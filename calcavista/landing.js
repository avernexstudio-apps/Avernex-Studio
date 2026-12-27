"use strict";(()=>{var Yv=Object.defineProperty;var Kv=(r,e,t)=>e in r?Yv(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Ie=(r,e,t)=>Kv(r,typeof e!="symbol"?e+"":e,t);var Pt=[{id:"typewriter",name:"Typewriter",tagline:"Round keys and a sheet of paper",scale:.94,plain:!0,colors:{background:"#23413D",displayBackground:"#1B3531",primaryText:"#F3ECDB",secondaryText:"#B7C4BB",numberKey:"#1A1B1C",numberKeyText:"#F3ECDB",operatorKey:"#EFE5CE",operatorKeyText:"#2A2620",equalsKey:"#9E2B25",equalsKeyText:"#FFFFFF",functionKey:"#3A4243",functionKeyText:"#F3ECDB",accent:"#E3B872",separator:"#44665F"},face:"#F5EFDF",text:"#25211C",soft:"#665D50",number:["#1A1B1C","#F3ECDB"],function:["#3A4243","#F3ECDB"],operator:["#EFE5CE","#2A2620"],equals:["#9E2B25","#FFFFFF"],page:["#EFE5CE","#2A2620"]},{id:"chocolate",name:"Chocolate Bar",tagline:"Best broken into squares",scale:1.05,plain:!1,colors:{background:"#3A1F14",displayBackground:"#2C160D",primaryText:"#FBEBDD",secondaryText:"#D3B29B",numberKey:"#6B3A22",numberKeyText:"#FBEBDD",operatorKey:"#E9C9A6",operatorKeyText:"#3A1F14",equalsKey:"#B3202F",equalsKeyText:"#FFFFFF",functionKey:"#4F2A1A",functionKeyText:"#FBEBDD",accent:"#E9C9A6",separator:"#6E4733"},face:"#2C160D",text:"#FBEBDD",soft:"#D3B29B",number:["#6B3A22","#FBEBDD"],function:["#4F2A1A","#FBEBDD"],operator:["#E9C9A6","#3A1F14"],equals:["#B3202F","#FFFFFF"],page:["#E9C9A6","#3A1F14"]},{id:"truckart",name:"Truck Art",tagline:"Horn OK please, sums OK too",scale:1,plain:!0,colors:{background:"#0F5C4D",displayBackground:"#0A4438",primaryText:"#FFF6DC",secondaryText:"#D9DDB8",numberKey:"#D81E5B",numberKeyText:"#FFFFFF",operatorKey:"#FF9F1C",operatorKeyText:"#331B00",equalsKey:"#1D4E9E",equalsKeyText:"#FFFFFF",functionKey:"#F8E9C0",functionKeyText:"#3A1230",accent:"#FFC145",separator:"#3B7F70"},face:"#FFF8E5",text:"#5A0F2E",soft:"#85506A",number:["#D81E5B","#FFFFFF"],function:["#F8E9C0","#3A1230"],operator:["#FF9F1C","#331B00"],equals:["#1D4E9E","#FFFFFF"],page:["#FF9F1C","#331B00"]},{id:"chrome",name:"Liquid Chrome",tagline:"Poured, polished, precise",scale:.86,plain:!1,colors:{background:"#1B2028",displayBackground:"#0E1218",primaryText:"#F1F5FA",secondaryText:"#AAB5C2",numberKey:"#2A313C",numberKeyText:"#FFFFFF",operatorKey:"#0E5E75",operatorKeyText:"#FFFFFF",equalsKey:"#B3202E",equalsKeyText:"#FFFFFF",functionKey:"#D5DCE4",functionKeyText:"#1B222C",accent:"#8FD3E6",separator:"#363F4C"},face:"#0E1218",text:"#F1F5FA",soft:"#AAB5C2",number:["#2A313C","#FFFFFF"],function:["#D5DCE4","#1B222C"],operator:["#0E5E75","#FFFFFF"],equals:["#B3202E","#FFFFFF"],page:["#D5DCE4","#1B222C"]},{id:"gems",name:"Cut Gems",tagline:"Flawless to the last digit",scale:1,plain:!0,colors:{background:"#2A1220",displayBackground:"#180A13",primaryText:"#FBF1F6",secondaryText:"#D6B8C7",numberKey:"#CFE9F5",numberKeyText:"#0F2E3E",operatorKey:"#0F6B57",operatorKeyText:"#FFFFFF",equalsKey:"#A8123A",equalsKeyText:"#FFFFFF",functionKey:"#F3BFD0",functionKeyText:"#4A1026",accent:"#F0A9BF",separator:"#4A2A3B"},face:"#180A13",text:"#FBF1F6",soft:"#D6B8C7",number:["#CFE9F5","#0F2E3E"],function:["#F3BFD0","#4A1026"],operator:["#0F6B57","#FFFFFF"],equals:["#A8123A","#FFFFFF"],page:["#F3BFD0","#4A1026"]}];var gt=[{name:"Original",body:"#EAE6F6",face:"#FBF9FF",text:"#2E2750",soft:"#5D5581",number:["#F7DDEA","#4A2340"],function:["#AEEFB6","#12492A"],operator:["#8CC8F7","#0B3057"],equals:["#1B69C9","#FFFFFF"]},{name:"Calculator Classic",body:"#2C2C2C",face:"#1C1C1C",text:"#00FF00",soft:"#00CC00",number:["#505050","#FFFFFF"],function:["#606060","#FFFFFF"],operator:["#707070","#FFFFFF"],equals:["#FF8800","#FFFFFF"]},{name:"Coral",body:"#FFF4F0",face:"#FFE5DB",text:"#8B2500",soft:"#B34200",number:["#FFD4C2","#8B2500"],function:["#FFDBC9","#B34200"],operator:["#FF7F50","#FFFFFF"],equals:["#FF6347","#FFFFFF"]},{name:"Sky Blue Light",body:"#E3F2FD",face:"#BBDEFB",text:"#0D47A1",soft:"#1565C0",number:["#FFFFFF","#0D47A1"],function:["#90CAF9","#0D47A1"],operator:["#1976D2","#FFFFFF"],equals:["#1565C0","#FFFFFF"]},{name:"Brutalist",body:"#3A3A3A",face:"#2A2A2A",text:"#FFFFFF",soft:"#CCCCCC",number:["#505050","#FFFFFF"],function:["#606060","#FFFFFF"],operator:["#FF5500","#000000"],equals:["#FF5500","#000000"]},{name:"Mint",body:"#ECFDF5",face:"#D1FAE5",text:"#064E3B",soft:"#065F46",number:["#D1FAE5","#064E3B"],function:["#A7F3D0","#064E3B"],operator:["#10B981","#FFFFFF"],equals:["#059669","#FFFFFF"]}];var zt=["Soft Clay","Abacus","Air Mail","Aquarium","Northern Lights","Foil Balloons","Bamboo","Toy Bricks","Log Cabin","Arcade Cabinet","Paper Canyon","Cassette Deck","Cool Cats","Chocolate Bar","Liquid Chrome","Cinema","Circuit Board","Citrus","Classroom","Cloud Nine","Cockpit","Comic Strip","Cookie Jar","Cork Board","Cricket Ground","Cube Town","Departures","Drafting Table","Drum Machine","Retro Echo","Emoji Party","Front Page","Garden","Cut Gems","Coloured Glass","Hologram","Honeycomb","Sunset Grid","Jigsaw","Kite Day","Library","Mainframe","Marbles","Maths Book","Metro Map","Little Monsters","Mosaic","Neon Sign","Origami","Wet Paint","Patchwork","Grand Piano","Planets","Solar Pocket","Pottery","Race Track","Road Trip","Robot Crew","Snow Day","Stone Tablet","Sweet Shop","Terrazzo","Till Roll","Torn Paper","Treasure Map","Truck Art","Typewriter","Watercolour","Rainy Day","Workshop"];function Fr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function zg(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},cl={duration:.5,overwrite:!1,delay:0},sd,In,Xt,Ui=1e8,It=1/Ui,Zf=Math.PI*2,jv=Zf/4,e1=0,Hg=Math.sqrt,t1=Math.cos,n1=Math.sin,vn=function(e){return typeof e=="string"},rn=function(e){return typeof e=="function"},Ur=function(e){return typeof e=="number"},eu=function(e){return typeof e>"u"},hr=function(e){return typeof e=="object"},pi=function(e){return e!==!1},od=function(){return typeof window<"u"},Gc=function(e){return rn(e)||vn(e)},Vg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Hn=Array.isArray,i1=/random\([^)]+\)/g,r1=/,\s*/g,Lg=/(?:-?\.?\d|\.)+/gi,ad=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ys=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Wf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ld=/[+-]=-?[.\d]+/,s1=/[^,'"\[\]\s]+/gi,o1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Kt,cr,Jf,cd,Ti={},Qc={},Gg,Wg=function(e){return(Qc=ko(e,Ti))&&Vn},tu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ul=function(e,t){return!t&&console.warn(e)},Xg=function(e,t){return e&&(Ti[e]=t)&&Qc&&(Qc[e]=t)||Ti},hl=function(){return 0},a1={suppressEvents:!0,isStart:!0,kill:!1},Wc={suppressEvents:!0,kill:!1},l1={suppressEvents:!0},ud={},fs=[],jf={},qg,fi={},Xf={},Dg=30,Xc=[],hd="",fd=function(e){var t=e[0],n,i;if(hr(t)||rn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Xc.length;i--&&!Xc[i].targetTest(t););n=Xc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new gd(e[i],n)))||e.splice(i,1);return e},ds=function(e){return e._gsap||fd(Bi(e))[0]._gsap},dd=function(e,t,n){return(n=e[t])&&rn(n)?e[t]():eu(n)&&e.getAttribute&&e.getAttribute(t)||n},jn=function(e,t){return(e=e.split(",")).forEach(t)||e},sn=function(e){return Math.round(e*1e5)/1e5||0},Yt=function(e){return Math.round(e*1e7)/1e7||0},Ks=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},c1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Yc=function(){var e=fs.length,t=fs.slice(0),n,i;for(jf={},fs.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},pd=function(e){return!!(e._initted||e._startAt||e.add)},Qg=function(e,t,n,i){fs.length&&!In&&Yc(),e.render(t,n,i||!!(In&&t<0&&pd(e))),fs.length&&!In&&Yc()},Yg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(s1).length<2?t:vn(e)?e.trim():e},Kg=function(e){return e},Ei=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},u1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ko=function(e,t){for(var n in t)e[n]=t[n];return e},Ng=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=hr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Kc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ol=function(e){var t=e.parent||Kt,n=e.keyframes?u1(Hn(e.keyframes)):Ei;if(pi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},h1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},$g=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},nu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},ps=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Xs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},f1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ed=function(e,t,n,i){return e._startAt&&(In?e._startAt.revert(Wc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},d1=function r(e){return!e||e._ts&&r(e.parent)},Fg=function(e){return e._repeat?zo(e._tTime,e=e.duration()+e._rDelay)*e:0},zo=function(e,t){var n=Math.floor(e=Yt(e/t));return e&&n===e?n-1:n},$c=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},iu=function(e){return e._end=Yt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},ru=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Yt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),iu(e),n._dirty||Xs(n,e)),e},Zg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=$c(e.rawTime(),t),(!t._dur||ml(0,t.totalDuration(),n)-t._tTime>It)&&t.render(n,!0)),Xs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-It}},ur=function(e,t,n,i){return t.parent&&ps(t),t._start=Yt((Ur(n)?n:!n&&Zc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Kt?Oi(e,n,t):e._time)+t._delay),t._end=Yt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),$g(e,t,"_first","_last",e._sort?"_start":0),Zc(t)||(e._recent=t),i||Zg(e,t),e._ts<0&&ru(e,e._tTime),e},Jg=function(e,t){return(Ti.ScrollTrigger||tu("scrollTrigger",t))&&Ti.ScrollTrigger.create(t,e)},jg=function(e,t,n,i,s){if(yd(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!In&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&qg!==di.frame)return fs.push(e),e._lazy=[s,i],1},p1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Zc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},m1=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&p1(e)&&!(!e._initted&&Zc(e))||(e._ts<0||e._dp._ts<0)&&!Zc(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=ml(0,e._tDur,t),u=zo(l,a),e._yoyo&&u&1&&(o=1-o),u!==zo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||In||i||e._zTime===It||!t&&e._zTime){if(!e._initted&&jg(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?It:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&ed(e,t,n,!0),e._onUpdate&&!n&&wi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&wi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ps(e,1),!n&&!In&&(wi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},g1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Ho=function(e,t,n,i){var s=e._repeat,o=Yt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Yt(o*(s+1)+e._rDelay*s):o,a>0&&!i&&ru(e,e._tTime=e._tDur*a),e.parent&&iu(e),n||Xs(e.parent,e),e},Og=function(e){return e instanceof zn?Xs(e):Ho(e,e._dur)},_1={_start:0,endTime:hl,totalDuration:hl},Oi=function r(e,t,n){var i=e.labels,s=e._recent||_1,o=e.duration()>=Ui?s.endTime(!1):e._dur,a,l,c;return vn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Hn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},al=function(e,t,n){var i=Ur(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=pi(l.vars.inherit)&&l.parent;o.immediateRender=pi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new an(t[0],o,t[s+1])},ms=function(e,t){return e||e===0?t(e):t},ml=function(e,t,n){return n<e?e:n>t?t:n},Ln=function(e,t){return!vn(e)||!(t=o1.exec(e))?"":t[1]},x1=function(e,t,n){return ms(n,function(i){return ml(e,t,i)})},td=[].slice,e0=function(e,t){return e&&hr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&hr(e[0]))&&!e.nodeType&&e!==cr},y1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return vn(i)&&!t||e0(i,1)?(s=n).push.apply(s,Bi(i)):n.push(i)})||n},Bi=function(e,t,n){return Xt&&!t&&Xt.selector?Xt.selector(e):vn(e)&&!n&&(Jf||!Vo())?td.call((t||cd).querySelectorAll(e),0):Hn(e)?y1(e,n):e0(e)?td.call(e,0):e?[e]:[]},nd=function(e){return e=Bi(e)[0]||ul("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Bi(t,n.querySelectorAll?n:n===e?ul("Invalid scope")||cd.createElement("div"):e)}},t0=function(e){return e.sort(function(){return .5-Math.random()})},n0=function(e){if(rn(e))return e;var t=hr(e)?e:{each:e},n=qs(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return vn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,g){var _=(g||t).length,p=o[_],m,y,T,v,M,S,x,b,C;if(!p){if(C=t.grid==="auto"?0:(t.grid||[1,Ui])[1],!C){for(x=-Ui;x<(x=g[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(p=o[_]=[],m=l?Math.min(C,_)*u-.5:i%C,y=C===Ui?0:l?_*h/C-.5:i/C|0,x=0,b=Ui,S=0;S<_;S++)T=S%C-m,v=y-(S/C|0),p[S]=M=c?Math.abs(c==="y"?v:T):Hg(T*T+v*v),M>x&&(x=M),M<b&&(b=M);i==="random"&&t0(p),p.max=x-b,p.min=b,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Ln(t.amount||t.each)||0,n=n&&_<0?L1(n):n}return _=(p[f]-p.min)/p.max||0,Yt(p.b+(n?n(_):_)*p.v)+p.u}},id=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Yt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ur(n)?0:Ln(n))}},i0=function(e,t){var n=Hn(e),i,s;return!n&&hr(e)&&(i=n=e.radius||Ui,e.values?(e=Bi(e.values),(s=!Ur(e[0]))&&(i*=i)):e=id(e.increment)),ms(t,n?rn(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ui,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:o,s||u===o||Ur(o)?u:u+Ln(o)}:id(e))},r0=function(e,t,n,i){return ms(Hn(e)?!t:n===!0?!!(n=0):!i,function(){return Hn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},v1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},S1=function(e,t){return function(n){return e(parseFloat(n))+(t||Ln(n))}},M1=function(e,t,n){return o0(e,t,0,1,n)},s0=function(e,t,n){return ms(n,function(i){return e[~~t(i)]})},b1=function r(e,t,n){var i=t-e;return Hn(e)?s0(e,r(0,e.length),t):ms(n,function(s){return(i+(s-e)%i)%i+e})},w1=function r(e,t,n){var i=t-e,s=i*2;return Hn(e)?s0(e,r(0,e.length-1),t):ms(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},Go=function(e){return e.replace(i1,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(r1);return r0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},o0=function(e,t,n,i,s){var o=t-e,a=i-n;return ms(s,function(l){return n+((l-e)/o*a||0)})},T1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=vn(e),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Hn(e)&&!Hn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(g){g*=h;var _=Math.min(f,~~g);return u[_](g-_)},n=t}else i||(e=ko(Hn(e)?[]:{},e));if(!u){for(l in t)_d.call(a,e,l,"get",t[l]);s=function(g){return Md(g,a)||(o?e.p:e)}}}return ms(n,s)},Ug=function(e,t,n){var i=e.labels,s=Ui,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},wi=function(e,t,n){var i=e.vars,s=i[t],o=Xt,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&fs.length&&Yc(),a&&(Xt=a),u=l?s.apply(c,l):s.call(c),Xt=o,u},rl=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!In),e.progress()<1&&wi(e,"onInterrupt"),e},Bo,a0=[],l0=function(e){if(e)if(e=!e.name&&e.default||e,od()||e.headless){var t=e.name,n=rn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:hl,render:Md,add:_d,kill:V1,modifier:H1,rawVars:0},o={targetTest:0,get:0,getSetter:su,aliases:{},register:0};if(Vo(),e!==i){if(fi[t])return;Ei(i,Ei(Kc(e,s),o)),ko(i.prototype,ko(s,Kc(e,o))),fi[i.prop=t]=i,e.targetTest&&(Xc.push(i),ud[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Xg(t,i),e.register&&e.register(Vn,i,ei)}else a0.push(e)},Ot=255,sl={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},qf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ot+.5|0},c0=function(e,t,n){var i=e?Ur(e)?[e>>16,e>>8&Ot,e&Ot]:0:sl.black,s,o,a,l,c,u,h,f,d,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),sl[e])i=sl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ot,i&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Lg),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=qf(l+1/3,s,o),i[1]=qf(l,s,o),i[2]=qf(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(ad),n&&i.length<4&&(i[3]=1),i}else i=e.match(Lg)||sl.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/Ot,o=i[1]/Ot,a=i[2]/Ot,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},u0=function(e){var t=[],n=[],i=-1;return e.split(Or).forEach(function(s){var o=s.match(Ys)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Bg=function(e,t,n){var i="",s=(e+i).match(Or),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=c0(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=u0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Or,"1").split(Ys),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Or),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},Or=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in sl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),E1=/hsl[a]?\(/,md=function(e){var t=e.join(" "),n;if(Or.lastIndex=0,Or.test(t))return n=E1.test(t),e[1]=Bg(e[1],n),e[0]=Bg(e[0],n,u0(e[1])),!0},fl,di=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,g=function _(p){var m=r()-i,y=p===!0,T,v,M,S;if((m>e||m<0)&&(n+=m-t),i+=m,M=i-n,T=M-o,(T>0||y)&&(S=++h.frame,f=M-h.time*1e3,h.time=M=M/1e3,o+=T+(T>=s?0:s-T),v=1),y||(l=c(_)),v)for(d=0;d<a.length;d++)a[d](M,f,S,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Gg&&(!Jf&&od()&&(cr=Jf=window,cd=cr.document||{},Ti.gsap=Vn,(cr.gsapVersions||(cr.gsapVersions=[])).push(Vn.version),Wg(Qc||cr.GreenSockGlobals||!cr.gsap&&cr||{}),a0.forEach(l0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},fl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),fl=0,c=hl},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,y){var T=m?function(v,M,S,x){p(v,M,S,x),h.remove(T)}:p;return h.remove(p),a[y?"unshift":"push"](T),Vo(),T},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),Vo=function(){return!fl&&di.wake()},yt={},A1=/^[\d.\-M][\d.\-,\s]/,R1=/["']/g,C1=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(R1,"").trim():+c,i=l.substr(a+1).trim();return t},P1=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},I1=function(e){var t=(e+"").split("("),n=yt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[C1(t[1])]:P1(e).split(",").map(Yg)):yt._CE&&A1.test(e)?yt._CE("",e):n},L1=function(e){return function(t){return 1-e(1-t)}},qs=function(e,t){return e&&(rn(e)?e:yt[e]||I1(e))||t},$s=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return jn(e,function(a){yt[a]=Ti[a]=s,yt[o=a.toLowerCase()]=n;for(var l in s)yt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=yt[a+"."+l]=s[l]}),s},h0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Qf=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Zf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*n1((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:h0(a);return s=Zf/s,l.config=function(c,u){return r(e,c,u)},l},Yf=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:h0(n);return i.config=function(s){return r(e,s)},i};jn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;$s(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});yt.Linear.easeNone=yt.none=yt.Linear.easeIn;$s("Elastic",Qf("in"),Qf("out"),Qf());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};$s("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);$s("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});$s("Circ",function(r){return-(Hg(1-r*r)-1)});$s("Sine",function(r){return r===1?1:-t1(r*jv)+1});$s("Back",Yf("in"),Yf("out"),Yf());yt.SteppedEase=yt.steps=Ti.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-It;return function(a){return((i*ml(0,o,a)|0)+s)*n}}};cl.ease=yt["quad.out"];jn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return hd+=r+","+r+"Params,"});var gd=function(e,t){this.id=e1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:dd,this.set=t?t.getSetter:su},dl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ho(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),fl||di.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Ho(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Vo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ru(this,n),!s._dp||s.parent||Zg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ur(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Qg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Fg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Fg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?zo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?$c(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(ml(-Math.abs(this._delay),a,s),i!==!1),iu(this),f1(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Vo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(s)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+It){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Yt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ur(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(pi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$c(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=l1);var i=In;return In=n,pd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),In=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Og(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Og(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Oi(this,n),pi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,pi(i)),this._dur||(this._zTime=-It),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-It)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=rn(n)?n:Kg,l=function(){var u=i.then;i.then=null,s&&s(),rn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){rl(this)},r})();Ei(dl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var zn=(function(r){zg(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=pi(n.sortChildren),Kt&&ur(n.parent||Kt,Fr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Jg(Fr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return al(0,arguments,this),this},t.from=function(i,s,o){return al(1,arguments,this),this},t.fromTo=function(i,s,o,a){return al(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,ol(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(i,s,Oi(this,o),1),this},t.call=function(i,s,o){return ur(this,an.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new an(i,o,Oi(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,ol(o).immediateRender=pi(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,ol(a).immediateRender=pi(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Yt(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,_,p,m,y,T,v,M,S,x;if(this!==Kt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,v=this._start,T=this._ts,m=!T,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=Yt(u%p),u===l?(_=this._repeat,f=c):(M=Yt(u/p),_=~~M,_&&_===M&&(f=c,_--),f>c&&(f=c)),M=zo(this._tTime,p),!a&&this._tTime&&M!==_&&this._tTime-M*p-this._dur<=0&&(M=_),S&&_&1&&(f=c-f,x=1),_!==M&&!this._lock){var b=S&&M&1,C=b===(S&&_&1);if(_<M&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Yt(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&wi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=_),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=g1(this,Yt(a),Yt(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!M&&(wi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=-It);break}}d=g}else{d=this._last;for(var R=i<0?i:f;d;){if(g=d._prev,(d._act||R<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(R-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(R-d._start)*d._ts,s,o||In&&pd(d)),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=R?-It:It);break}}d=g}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-It)._zTime=f>=a?1:-1,this._ts))return this._start=v,iu(this),this.render(i,s,o);this._onUpdate&&!s&&wi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ps(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(wi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Ur(s)||(s=Oi(this,s,i)),!(i instanceof dl)){if(Hn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(vn(i))return this.addLabel(i,s);if(rn(i))i=an.delayedCall(0,i);else return this}return this!==i?ur(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ui);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof an?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return vn(i)?this.removeLabel(i):rn(i)?this.killTweensOf(i):(i.parent===this&&nu(this,i),i===this._recent&&(this._recent=this._last),Xs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Yt(di.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Oi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=an.delayedCall(0,s||hl,o);return a.data="isPause",this._hasPause=1,ur(this,a,Oi(this,i))},t.removePause=function(i){var s=this._first;for(i=Oi(this,i);s;)s._start===i&&s.data==="isPause"&&ps(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)hs!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Bi(i),l=this._first,c=Ur(s),u;l;)l instanceof an?c1(l._targets,a)&&(c?(!hs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Oi(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=an.to(o,Ei({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&Ho(g,p,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,h||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,Ei({startAt:{time:Oi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Ug(this,Oi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Ug(this,Oi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Yt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Xs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Xs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ui,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ur(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Yt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Ho(o,o===Kt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Kt._ts&&(Qg(Kt,$c(i,Kt)),qg=di.frame),di.frame>=Dg){Dg+=mi.autoSleep||120;var s=Kt._first;if((!s||!s._ts)&&mi.autoSleep&&di._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||di.sleep()}}},e})(dl);Ei(zn.prototype,{_lock:0,_hasPause:0,_forcing:0});var D1=function(e,t,n,i,s,o,a){var l=new ei(this._pt,e,t,0,1,Sd,null,s),c=0,u=0,h,f,d,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Go(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),f=n.match(Wf)||[];h=Wf.exec(i);)g=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?Ks(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=Wf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ld.test(i)||m)&&(l.e=0),this._pt=l,l},_d=function(e,t,n,i,s,o,a,l,c,u){rn(i)&&(i=i(s||0,e,o));var h=e[t],f=n!=="get"?n:rn(h)?c?e[t.indexOf("set")||!rn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=rn(h)?c?B1:d0:vd,g;if(vn(i)&&(~i.indexOf("random(")&&(i=Go(i)),i.charAt(1)==="="&&(g=Ks(f,i)+(Ln(f)||0),(g||g===0)&&(i=g))),!u||f!==i||rd)return!isNaN(f*i)&&i!==""?(g=new ei(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?z1:p0,0,d),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!h&&!(t in e)&&tu(t,i),D1.call(this,e,t,f,i,d,l||mi.stringFilter,c))},N1=function(e,t,n,i,s){if(rn(e)&&(e=ll(e,s,t,n,i)),!hr(e)||e.style&&e.nodeType||Hn(e)||Vg(e))return vn(e)?ll(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=ll(e[a],s,t,n,i);return o},xd=function(e,t,n,i,s,o){var a,l,c,u;if(fi[e]&&(a=new fi[e]).init(s,a.rawVars?t[e]:N1(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new ei(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Bo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},hs,rd,yd=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,y=m&&m.data==="nested"?m.vars.targets:p,T=e._overwrite==="auto"&&!sd,v=e.timeline,M=i.easeReverse||h,S,x,b,C,R,D,I,N,F,V,Q,k,J;if(v&&(!f||!s)&&(s="none"),e._ease=qs(s,cl.ease),e._rEase=M&&(qs(M)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||f&&!i.stagger){if(N=p[0]?ds(p[0]).harness:0,k=N&&i[N.prop],S=Kc(i,ud),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&g?Wc:a1),_._lazy=0),o){if(ps(e._startAt=an.set(p,Ei({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&pi(l),startAt:null,delay:0,onUpdate:c&&function(){return wi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In||!a&&!d)&&e._startAt.revert(Wc),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),b=Ei({overwrite:!1,data:"isFromStart",lazy:a&&!_&&pi(l),immediateRender:a,stagger:0,parent:m},S),k&&(b[N.prop]=k),ps(e._startAt=an.set(p,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In?e._startAt.revert(Wc):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&pi(l)||l&&!g,x=0;x<p.length;x++){if(R=p[x],I=R._gsap||fd(p)[x]._gsap,e._ptLookup[x]=V={},jf[I.id]&&fs.length&&Yc(),Q=y===p?x:y.indexOf(R),N&&(F=new N).init(R,k||S,e,Q,y)!==!1&&(e._pt=C=new ei(e._pt,R,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(q){V[q]=C}),F.priority&&(D=1)),!N||k)for(b in S)fi[b]&&(F=xd(b,S,e,Q,R,y))?F.priority&&(D=1):V[b]=C=_d.call(e,R,b,"get",S[b],Q,y,0,i.stringFilter);e._op&&e._op[x]&&e.kill(R,e._op[x]),T&&e._pt&&(hs=e,Kt.killTweensOf(R,V,e.globalTime(t)),J=!e.parent,hs=0),e._pt&&l&&(jf[I.id]=1)}D&&bd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!J,f&&t<=0&&v.render(Ui,!0,!0)},F1=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return rd=1,e.vars[t]="+=0",yd(e,a),rd=0,l?ul(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=sn(n)+Ln(h.e)),h.b&&(h.b=u.s+Ln(h.b))},O1=function(e,t){var n=e[0]?ds(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=ko({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},U1=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Hn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ll=function(e,t,n,i,s){return rn(e)?e.call(t,n,i,s):vn(e)&&~e.indexOf("random(")?Go(e):e},Jc=hd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",f0={};jn(Jc+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return f0[r]=1});Jc=Jc.split(",");var an=(function(r){zg(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ol(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=i.parent||Kt,y=(Hn(n)||Vg(n)?Ur(n[0]):"length"in i)?[n]:Bi(n),T,v,M,S,x,b,C,R;if(a._targets=y.length?fd(y):ul("GSAP target "+n+" not found. https://gsap.com",!mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||Gc(c)||Gc(u)){i=a.vars;var D=i.easeReverse||i.yoyoEase;if(T=a.timeline=new zn({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:y}),T.kill(),T.parent=T._dp=Fr(a),T._start=0,f||Gc(c)||Gc(u)){if(S=y.length,C=f&&n0(f),hr(f))for(x in f)~Jc.indexOf(x)&&(R||(R={}),R[x]=f[x]);for(v=0;v<S;v++)M=Kc(i,f0),M.stagger=0,D&&(M.easeReverse=D),R&&ko(M,R),b=y[v],M.duration=+ll(c,Fr(a),v,b,y),M.delay=(+ll(u,Fr(a),v,b,y)||0)-a._delay,!f&&S===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),T.to(b,M,C?C(v,b,y):0),T._ease=yt.none;T.duration()?c=u=0:a.timeline=0}else if(g){ol(Ei(T.vars.defaults,{ease:"none"})),T._ease=qs(g.ease||i.ease||"none");var I=0,N,F,V;if(Hn(g))g.forEach(function(Q){return T.to(y,Q,">")}),T.duration();else{M={};for(x in g)x==="ease"||x==="easeEach"||U1(x,g[x],M,g.easeEach);for(x in M)for(N=M[x].sort(function(Q,k){return Q.t-k.t}),I=0,v=0;v<N.length;v++)F=N[v],V={ease:F.e,duration:(F.t-(v?N[v-1].t:0))/100*c},V[x]=F.v,T.to(y,V,I),I+=V.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return d===!0&&!sd&&(hs=Fr(a),Kt.killTweensOf(y),hs=0),ur(m,Fr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!g&&a._start===Yt(m._time)&&pi(h)&&d1(Fr(a))&&m.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),p&&Jg(Fr(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-It&&!u?l:i<It?0:i,f,d,g,_,p,m,y,T;if(!c)m1(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,T=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=Yt(h%_),h===l?(g=this._repeat,f=c):(p=Yt(h/_),g=~~p,g&&g===p?(f=c,g--):f>c&&(f=c)),m=this._yoyo&&g&1,m&&(f=c-f),p=zo(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=h,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(Yt(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(jg(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var M=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(v?-1:1)/M:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!p&&(wi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;T&&T.render(i<0?i:T._dur*T._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&ed(this,i,s,o),wi(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&wi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&ed(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&ps(this,1),!s&&!(u&&!a)&&(h||a||m)&&(wi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){fl||di.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||yd(this,c),u=this._ease(c/this._dur),F1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(ru(this,0),this.parent||$g(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?rl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!In),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,hs&&hs.vars.overwrite!==!0)._first||rl(this),this.parent&&o!==this.timeline.totalDuration()&&Ho(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Bi(i):a,c=this._ptLookup,u=this._pt,h,f,d,g,_,p,m;if((!s||s==="all")&&h1(a,l))return s==="all"&&(this._pt=0),rl(this);for(h=this._op=this._op||[],s!=="all"&&(vn(s)&&(_={},jn(s,function(y){return _[y]=1}),s=_),s=O1(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,g=f,d={}):(d=h[m]=h[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&nu(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&rl(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return al(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return al(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Kt.killTweensOf(i,s,o)},e})(dl);Ei(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});jn("staggerTo,staggerFrom,staggerFromTo",function(r){an[r]=function(){var e=new zn,t=td.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var vd=function(e,t,n){return e[t]=n},d0=function(e,t,n){return e[t](n)},B1=function(e,t,n,i){return e[t](i.fp,n)},k1=function(e,t,n){return e.setAttribute(t,n)},su=function(e,t){return rn(e[t])?d0:eu(e[t])&&e.setAttribute?k1:vd},p0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},z1=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Sd=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Md=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},H1=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},V1=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?nu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},G1=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},bd=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},ei=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||p0,this.d=l||this,this.set=c||vd,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=G1,this.m=n,this.mt=s,this.tween=i},r})();jn(hd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ud[r]=1});Ti.TweenMax=Ti.TweenLite=an;Ti.TimelineLite=Ti.TimelineMax=zn;Kt=new zn({sortChildren:!1,defaults:cl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});mi.stringFilter=md;var Qs=[],qc={},W1=[],kg=0,X1=0,Kf=function(e){return(qc[e]||W1).map(function(t){return t()})},pl=function(){var e=Date.now(),t=[];e-kg>2&&(Kf("matchMediaInit"),Qs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=cr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Kf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),kg=e,Kf("matchMedia"))},m0=(function(){function r(t,n){this.selector=n&&nd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=X1++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){rn(n)&&(s=i,i=n,n=rn);var o=this,a=function(){var c=Xt,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=nd(s)),Xt=o,h=i.apply(o,arguments),rn(h)&&o._r.push(h),Xt=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===rn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Xt;Xt=null,n(this),Xt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof an&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof zn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Qs.length;o--;)Qs[o].id===this.id&&Qs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(pl):a.removeEventListener("change",pl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),q1=(function(){function r(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){hr(n)||(n={matches:n});var o=new m0(0,s||this.scope),a=o.conditions={},l,c,u;Xt&&!o.selector&&(o.selector=Xt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=cr.matchMedia(n[c]),l&&(Qs.indexOf(o)<0&&Qs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(pl):l.addEventListener("change",pl),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),jc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return l0(i)})},timeline:function(e){return new zn(e)},getTweensOf:function(e,t){return Kt.getTweensOf(e,t)},getProperty:function(e,t,n,i){vn(e)&&(e=Bi(e)[0]);var s=ds(e||{}).get,o=n?Kg:Yg;return n==="native"&&(n=""),e&&(t?o((fi[t]&&fi[t].get||s)(e,t,n,i)):function(a,l,c){return o((fi[a]&&fi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Bi(e),e.length>1){var i=e.map(function(u){return Vn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=fi[t],a=ds(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;Bo._pt=0,h.init(e,n?u+n:u,Bo,0,[e]),h.render(1,h),Bo._pt&&Md(1,Bo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Vn.to(e,Ei((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=qs(e.ease,cl.ease)),Ng(cl,e||{})},config:function(e){return Ng(mi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!fi[a]&&!Ti[a]&&ul(t+" effect requires "+a+" plugin.")}),Xf[t]=function(a,l,c){return n(Bi(a),Ei(l||{},s),c)},o&&(zn.prototype[t]=function(a,l,c){return this.add(Xf[t](a,hr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){yt[e]=qs(t)},parseEase:function(e,t){return arguments.length?qs(e,t):yt},getById:function(e){return Kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new zn(e),i,s;for(n.smoothChildTiming=pi(e.smoothChildTiming),Kt.remove(n),n._dp=0,n._time=n._tTime=Kt._time,i=Kt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof an&&i.vars.onComplete===i._targets[0]))&&ur(n,i,i._start-i._delay),i=s;return ur(Kt,n,0),n},context:function(e,t){return e?new m0(e,t):Xt},matchMedia:function(e){return new q1(e)},matchMediaRefresh:function(){return Qs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||pl()},addEventListener:function(e,t){var n=qc[e]||(qc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=qc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:b1,wrapYoyo:w1,distribute:n0,random:r0,snap:i0,normalize:M1,getUnit:Ln,clamp:x1,splitColor:c0,toArray:Bi,selector:nd,mapRange:o0,pipe:v1,unitize:S1,interpolate:T1,shuffle:t0},install:Wg,effects:Xf,ticker:di,updateRoot:zn.updateRoot,plugins:fi,globalTimeline:Kt,core:{PropTween:ei,globals:Xg,Tween:an,Timeline:zn,Animation:dl,getCache:ds,_removeLinkedListItem:nu,reverting:function(){return In},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return sd=e}}};jn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return jc[r]=an[r]});di.add(zn.updateRoot);Bo=jc.to({},{duration:0});var Q1=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Y1=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Q1(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},$f=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(vn(s)&&(l={},jn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Y1(a,s)}}}},Vn=jc.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)In?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},$f("roundProps",id),$f("modifiers"),$f("snap",i0))||jc;an.version=zn.version=Vn.version="3.15.1";Gg=1;od()&&Vo();var K1=yt.Power0,$1=yt.Power1,Z1=yt.Power2,J1=yt.Power3,j1=yt.Power4,eS=yt.Linear,tS=yt.Quad,nS=yt.Cubic,iS=yt.Quart,rS=yt.Quint,sS=yt.Strong,oS=yt.Elastic,aS=yt.Back,lS=yt.SteppedEase,cS=yt.Bounce,uS=yt.Sine,hS=yt.Expo,fS=yt.Circ;var g0,gs,Xo,Cd,eo,dS,_0,Pd,pS=function(){return typeof window<"u"},kr={},js=180/Math.PI,qo=Math.PI/180,Wo=Math.atan2,x0=1e8,Id=/([A-Z])/g,mS=/(left|right|width|margin|padding|x)/i,gS=/[\s,\(]\S/,fr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Td=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_S=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},xS=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},yS=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vS=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},E0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},A0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},SS=function(e,t,n){return e.style[t]=n},MS=function(e,t,n){return e.style.setProperty(t,n)},bS=function(e,t,n){return e._gsap[t]=n},wS=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},TS=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},ES=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},$t="transform",gi=$t+"Origin",AS=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in kr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=fr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Br(i,a)}):this.tfm[e]=o.x?o[e]:Br(i,e),e===gi&&(this.tfm.zOrigin=o.zOrigin);else return fr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf($t)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gi,t,"")),e=$t}(s||t)&&this.props.push(e,t,s[e])},R0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},RS=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Id,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Pd(),(!s||!s.isStart)&&!n[$t]&&(R0(n),i.zOrigin&&n[gi]&&(n[gi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},C0=function(e,t){var n={target:e,props:[],revert:RS,save:AS};return e._gsap||Vn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},P0,Ed=function(e,t){var n=gs.createElementNS?gs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):gs.createElement(e);return n&&n.style?n:gs.createElement(e)},Ai=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Id,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Qo(t)||t,1)||""},y0="O,Moz,ms,Ms,Webkit".split(","),Qo=function(e,t,n){var i=t||eo,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(y0[o]+e in s););return o<0?null:(o===3?"ms":o>=0?y0[o]:"")+e},Ad=function(){pS()&&window.document&&(g0=window,gs=g0.document,Xo=gs.documentElement,eo=Ed("div")||{style:{}},dS=Ed("div"),$t=Qo($t),gi=$t+"Origin",eo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",P0=!!Qo("perspective"),Pd=Vn.core.reverting,Cd=1)},v0=function(e){var t=e.ownerSVGElement,n=Ed("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Xo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Xo.removeChild(n),s},S0=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},I0=function(e){var t,n;try{t=e.getBBox()}catch{t=v0(e),n=1}return t&&(t.width||t.height)||n||(t=v0(e)),t&&!t.width&&!t.x&&!t.y?{x:+S0(e,["x","cx","x1"])||0,y:+S0(e,["y","cy","y1"])||0,width:0,height:0}:t},L0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&I0(e))},xs=function(e,t){if(t){var n=e.style,i;t in kr&&t!==gi&&(t=$t),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Id,"-$1").toLowerCase())):n.removeAttribute(t)}},_s=function(e,t,n,i,s,o){var a=new ei(e._pt,t,n,0,1,o?A0:E0);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},M0={deg:1,rad:1,turn:1},CS={grid:1,flex:1},ys=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=eo.style,l=mS.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",g,_,p,m;if(i===o||!s||M0[i]||M0[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&L0(e),(d||o==="%")&&(kr[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],sn(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===gs||!_.appendChild)&&(_=gs.body),p=_._gsap,p&&d&&p.width&&l&&p.time===di.time&&!p.uncache)return sn(s/p.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,g=e[u],y?e.style[t]=y:xs(e,t)}else(d||o==="%")&&!CS[Ai(_,"display")]&&(a.position=Ai(e,"position")),_===e&&(a.position="static"),_.appendChild(eo),g=eo[u],_.removeChild(eo),a.position="absolute";return l&&d&&(p=ds(_),p.time=di.time,p.width=_[u]),sn(f?g*s/h:g&&s?h/g*s:0)},Br=function(e,t,n,i){var s;return Cd||Ad(),t in fr&&t!=="transform"&&(t=fr[t],~t.indexOf(",")&&(t=t.split(",")[0])),kr[t]&&t!=="transform"?(s=xl(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:au(Ai(e,gi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=ou[t]&&ou[t](e,t,n)||Ai(e,t)||dd(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ys(e,t,s,n)+n:s},PS=function(e,t,n,i){if(!n||n==="none"){var s=Qo(t,e,1),o=s&&Ai(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Ai(e,"borderTopColor"))}var a=new ei(this._pt,e.style,t,0,1,Sd),l=0,c=0,u,h,f,d,g,_,p,m,y,T,v,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ai(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Ai(e,t)||i,_?e.style[t]=_:xs(e,t)),u=[n,i],md(u),n=u[0],i=u[1],f=n.match(Ys)||[],M=i.match(Ys)||[],M.length){for(;h=Ys.exec(i);)p=h[0],y=i.substring(l,h.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,v=_.substr((d+"").length),p.charAt(1)==="="&&(p=Ks(d,p)+v),m=parseFloat(p),T=p.substr((m+"").length),l=Ys.lastIndex-T.length,T||(T=T||mi.units[t]||v,l===i.length&&(i+=T,a.e+=T)),v!==T&&(d=ys(e,t,_,T)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:d,c:m-d,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?A0:E0;return ld.test(i)&&(a.e=0),this._pt=a,a},b0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},IS=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=b0[n]||n,t[1]=b0[i]||i,t.join(" ")},LS=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],kr[a]&&(l=1,a=a==="transformOrigin"?gi:$t),xs(n,a);l&&(xs(n,$t),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",xl(n,1),o.uncache=1,R0(i)))}},ou={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new ei(e._pt,t,n,0,0,LS);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},_l=[1,0,0,1,0,0],D0={},N0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},w0=function(e){var t=Ai(e,$t);return N0(t)?_l:t.substr(7).match(ad).map(sn)},Ld=function(e,t){var n=e._gsap||ds(e),i=e.style,s=w0(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?_l:s):(s===_l&&!e.offsetParent&&e!==Xo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Xo.appendChild(e)),s=w0(e),l?i.display=l:xs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Xo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Rd=function(e,t,n,i,s,o){var a=e._gsap,l=s||Ld(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],T=t.split(" "),v=parseFloat(T[0])||0,M=parseFloat(T[1])||0,S,x,b,C;n?l!==_l&&(x=d*p-g*_)&&(b=v*(p/x)+M*(-_/x)+(_*y-p*m)/x,C=v*(-g/x)+M*(d/x)-(d*y-g*m)/x,v=b,M=C):(S=I0(e),v=S.x+(~T[0].indexOf("%")?v/100*S.width:v),M=S.y+(~(T[1]||T[0]).indexOf("%")?M/100*S.height:M)),i||i!==!1&&a.smooth?(m=v-c,y=M-u,a.xOffset=h+(m*d+y*_)-m,a.yOffset=f+(m*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=M,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[gi]="0px 0px",o&&(_s(o,a,"xOrigin",c,v),_s(o,a,"yOrigin",u,M),_s(o,a,"xOffset",h,a.xOffset),_s(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+M)},xl=function(e,t){var n=e._gsap||new gd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Ai(e,gi)||"0",u,h,f,d,g,_,p,m,y,T,v,M,S,x,b,C,R,D,I,N,F,V,Q,k,J,q,P,de,ve,Ge,$,_e;return u=h=f=_=p=m=y=T=v=0,d=g=1,n.svg=!!(e.getCTM&&L0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[$t]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[$t]!=="none"?l[$t]:"")),i.scale=i.rotate=i.translate="none"),x=Ld(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Rd(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,S=n.yOrigin||0,x!==_l&&(D=x[0],I=x[1],N=x[2],F=x[3],u=V=x[4],h=Q=x[5],x.length===6?(d=Math.sqrt(D*D+I*I),g=Math.sqrt(F*F+N*N),_=D||I?Wo(I,D)*js:0,y=N||F?Wo(N,F)*js+_:0,y&&(g*=Math.abs(Math.cos(y*qo))),n.svg&&(u-=M-(M*D+S*N),h-=S-(M*I+S*F))):(_e=x[6],Ge=x[7],P=x[8],de=x[9],ve=x[10],$=x[11],u=x[12],h=x[13],f=x[14],b=Wo(_e,ve),p=b*js,b&&(C=Math.cos(-b),R=Math.sin(-b),k=V*C+P*R,J=Q*C+de*R,q=_e*C+ve*R,P=V*-R+P*C,de=Q*-R+de*C,ve=_e*-R+ve*C,$=Ge*-R+$*C,V=k,Q=J,_e=q),b=Wo(-N,ve),m=b*js,b&&(C=Math.cos(-b),R=Math.sin(-b),k=D*C-P*R,J=I*C-de*R,q=N*C-ve*R,$=F*R+$*C,D=k,I=J,N=q),b=Wo(I,D),_=b*js,b&&(C=Math.cos(b),R=Math.sin(b),k=D*C+I*R,J=V*C+Q*R,I=I*C-D*R,Q=Q*C-V*R,D=k,V=J),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=sn(Math.sqrt(D*D+I*I+N*N)),g=sn(Math.sqrt(Q*Q+_e*_e)),b=Wo(V,Q),y=Math.abs(b)>2e-4?b*js:0,v=$?1/($<0?-$:$):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!N0(Ai(e,$t)),k&&e.setAttribute("transform",k))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=sn(d),n.scaleY=sn(g),n.rotation=sn(_)+a,n.rotationX=sn(p)+a,n.rotationY=sn(m)+a,n.skewX=y+a,n.skewY=T+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[gi]=au(c)),n.xOffset=n.yOffset=0,n.force3D=mi.force3D,n.renderTransform=n.svg?NS:P0?F0:DS,n.uncache=0,n},au=function(e){return(e=e.split(" "))[0]+" "+e[1]},wd=function(e,t,n){var i=Ln(t);return sn(parseFloat(t)+parseFloat(ys(e,"x",n+"px",i)))+i},DS=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,F0(e,t)},Zs="0deg",gl="0px",Js=") ",F0=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,T=n.zOrigin,v="",M=m==="auto"&&e&&e!==1||m===!0;if(T&&(h!==Zs||u!==Zs)){var S=parseFloat(u)*qo,x=Math.sin(S),b=Math.cos(S),C;S=parseFloat(h)*qo,C=Math.cos(S),o=wd(y,o,x*C*-T),a=wd(y,a,-Math.sin(S)*-T),l=wd(y,l,b*C*-T+T)}p!==gl&&(v+="perspective("+p+Js),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(M||o!==gl||a!==gl||l!==gl)&&(v+=l!==gl||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Js),c!==Zs&&(v+="rotate("+c+Js),u!==Zs&&(v+="rotateY("+u+Js),h!==Zs&&(v+="rotateX("+h+Js),(f!==Zs||d!==Zs)&&(v+="skew("+f+", "+d+Js),(g!==1||_!==1)&&(v+="scale("+g+", "+_+Js),y.style[$t]=v||"translate(0, 0)"},NS=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,T=parseFloat(o),v=parseFloat(a),M,S,x,b,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=qo,c*=qo,M=Math.cos(l)*h,S=Math.sin(l)*h,x=Math.sin(l-c)*-f,b=Math.cos(l-c)*f,c&&(u*=qo,C=Math.tan(c-u),C=Math.sqrt(1+C*C),x*=C,b*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),M*=C,S*=C)),M=sn(M),S=sn(S),x=sn(x),b=sn(b)):(M=h,b=f,S=x=0),(T&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(T=ys(d,"x",o,"px"),v=ys(d,"y",a,"px")),(g||_||p||m)&&(T=sn(T+g-(g*M+_*x)+p),v=sn(v+_-(g*S+_*b)+m)),(i||s)&&(C=d.getBBox(),T=sn(T+i/100*C.width),v=sn(v+s/100*C.height)),C="matrix("+M+","+S+","+x+","+b+","+T+","+v+")",d.setAttribute("transform",C),y&&(d.style[$t]=C)},FS=function(e,t,n,i,s){var o=360,a=vn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?js:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*x0)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*x0)%o-~~(c/o)*o)),e._pt=f=new ei(e._pt,t,n,i,c,_S),f.e=u,f.u="deg",e._props.push(n),f},T0=function(e,t){for(var n in t)e[n]=t[n];return e},OS=function(e,t,n){var i=T0({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[$t]=t,a=xl(n,1),xs(n,$t),n.setAttribute("transform",c)):(c=getComputedStyle(n)[$t],o[$t]=t,a=xl(n,1),o[$t]=c);for(l in kr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Ln(c),g=Ln(u),h=d!==g?ys(n,l,c,g):parseFloat(c),f=parseFloat(u),e._pt=new ei(e._pt,a,l,h,f-h,Td),e._pt.u=g||0,e._props.push(l));T0(a,i)};jn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});ou[e>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return Br(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,h)}});var Dd={name:"css",register:Ad,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,g,_,p,m,y,T,v,M,S,x,b,C;Cd||Ad(),this.styles=this.styles||C0(e),b=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(fi[_]&&xd(_,t,n,i,e,s)))){if(d=typeof u,g=ou[_],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=Go(u)),g)g(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Or.lastIndex=0,Or.test(c)||(p=Ln(c),m=Ln(u),m?p!==m&&(c=ys(e,_,c,m)+m):p&&(u+=p)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),b.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],vn(c)&&~c.indexOf("random(")&&(c=Go(c)),Ln(c+"")||c==="auto"||(c+=mi.units[_]||Ln(Br(e,_))||""),(c+"").charAt(1)==="="&&(c=Br(e,_))):c=Br(e,_),f=parseFloat(c),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),_ in fr&&(_==="autoAlpha"&&(f===1&&Br(e,"visibility")==="hidden"&&h&&(f=0),b.push("visibility",0,a.visibility),_s(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=fr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),T=_ in kr,T){if(this.styles.save(_),C=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Ai(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=Ai(e,"perspective"),R?e.style.perspective=R:xs(e,"perspective")}h=parseFloat(u)}if(v||(M=e._gsap,M.renderTransform&&!t.parseTransform||xl(e,t.parseTransform),S=t.smoothOrigin!==!1&&M.smooth,v=this._pt=new ei(this._pt,a,$t,0,1,M.renderTransform,M,0,-1),v.dep=1),_==="scale")this._pt=new ei(this._pt,M,"scaleY",M.scaleY,(y?Ks(M.scaleY,y+h):h)-M.scaleY||0,Td),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){b.push(gi,0,a[gi]),u=IS(u),M.svg?Rd(e,u,0,S,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==M.zOrigin&&_s(this,M,"zOrigin",M.zOrigin,m),_s(this,a,_,au(c),au(u)));continue}else if(_==="svgOrigin"){Rd(e,u,1,S,0,this);continue}else if(_ in D0){FS(this,M,_,f,y?Ks(f,y+u):u);continue}else if(_==="smoothOrigin"){_s(this,M,"smooth",M.smooth,u);continue}else if(_==="force3D"){M[_]=u;continue}else if(_==="transform"){OS(this,u,e);continue}}else _ in a||(_=Qo(_)||_);if(T||(h||h===0)&&(f||f===0)&&!gS.test(u)&&_ in a)p=(c+"").substr((f+"").length),h||(h=0),m=Ln(u)||(_ in mi.units?mi.units[_]:p),p!==m&&(f=ys(e,_,c,m)),this._pt=new ei(this._pt,T?M:a,_,f,(y?Ks(f,y+h):h)-f,!T&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?vS:Td),this._pt.u=m||0,T&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=yS):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=xS);else if(_ in a)PS.call(this,e,_,c,y?y+u:u);else if(_ in e)this.add(e,_,c||e[_],y?y+u:u,i,s);else if(_!=="parseTransform"){tu(_,u);continue}T||(_ in a?b.push(_,0,a[_]):typeof e[_]=="function"?b.push(_,2,e[_]()):b.push(_,1,c||e[_])),o.push(_)}}x&&bd(this)},render:function(e,t){if(t.tween._time||!Pd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Br,aliases:fr,getSetter:function(e,t,n){var i=fr[t];return i&&i.indexOf(",")<0&&(t=i),t in kr&&t!==gi&&(e._gsap.x||Br(e,"x"))?n&&_0===n?t==="scale"?wS:bS:(_0=n||{})&&(t==="scale"?TS:ES):e.style&&!eu(e.style[t])?SS:~t.indexOf("-")?MS:su(e,t)},core:{_removeProperty:xs,_getMatrix:Ld}};Vn.utils.checkPrefix=Qo;Vn.core.getStyleSaver=C0;(function(r,e,t,n){var i=jn(r+","+e+","+t,function(s){kr[s]=1});jn(e,function(s){mi.units[s]="deg",D0[s]=1}),fr[i[13]]=r+","+e,jn(n,function(s){var o=s.split(":");fr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");jn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){mi.units[r]="px"});Vn.registerPlugin(Dd);var tt=Vn.registerPlugin(Dd)||Vn,hR=tt.core.Tween;function O0(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function US(r,e,t){return e&&O0(r.prototype,e),t&&O0(r,t),r}var Dn,uu,BS,_i,vs,Ss,Ko,B0,to,$o,k0,zr,Zi,z0,H0=function(){return Dn||typeof window<"u"&&(Dn=window.gsap)&&Dn.registerPlugin&&Dn},V0=1,Yo=[],st=[],Ji=[],vl=Date.now,Nd=function(e,t){return t},kS=function(){var e=$o.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,st),i.push.apply(i,Ji),st=n,Ji=i,Nd=function(o,a){return t[o](a)}},Vr=function(e,t){return~Ji.indexOf(e)&&Ji[Ji.indexOf(e)+1][t]},Sl=function(e){return!!~k0.indexOf(e)},ni=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},ti=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},lu="scrollLeft",cu="scrollTop",Fd=function(){return zr&&zr.isPressed||st.cache++},hu=function(e,t){var n=function i(s){if(s||s===0){V0&&_i.history.scrollRestoration!=="manual"&&(_i.history.scrollRestoration="manual");var o=zr&&zr.isPressed;s=i.v=Math.round(s)||(zr&&zr.iOS?1:0),e(s),i.cacheID=st.cache,o&&Nd("ss",s)}else(t||st.cache!==i.cacheID||Nd("ref"))&&(i.cacheID=st.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Gn={s:lu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:hu(function(r){return arguments.length?_i.scrollTo(r,hn.sc()):_i.pageXOffset||vs[lu]||Ss[lu]||Ko[lu]||0})},hn={s:cu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Gn,sc:hu(function(r){return arguments.length?_i.scrollTo(Gn.sc(),r):_i.pageYOffset||vs[cu]||Ss[cu]||Ko[cu]||0})},ii=function(e,t){return(t&&t._ctx&&t._ctx.selector||Dn.utils.toArray)(e)[0]||(typeof e=="string"&&Dn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},zS=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Hr=function(e,t){var n=t.s,i=t.sc;Sl(e)&&(e=vs.scrollingElement||Ss);var s=st.indexOf(e),o=i===hn.sc?1:2;!~s&&(s=st.push(e)-1),st[s+o]||ni(e,"scroll",Fd);var a=st[s+o],l=a||(st[s+o]=hu(Vr(e,n),!0)||(Sl(e)?i:hu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Dn.getProperty(e,"scrollBehavior")==="smooth"),l},fu=function(e,t,n){var i=e,s=e,o=vl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(g,_){var p=vl();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=vl();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:h,getVelocity:f}},yl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},U0=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},G0=function(){$o=Dn.core.globals().ScrollTrigger,$o&&$o.core&&kS()},W0=function(e){return Dn=e||H0(),!uu&&Dn&&typeof document<"u"&&document.body&&(_i=window,vs=document,Ss=vs.documentElement,Ko=vs.body,k0=[_i,vs,Ss,Ko],BS=Dn.utils.clamp,z0=Dn.core.context||function(){},to="onpointerenter"in Ko?"pointer":"mouse",B0=on.isTouch=_i.matchMedia&&_i.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in _i||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Zi=on.eventTypes=("ontouchstart"in Ss?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ss?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return V0=0},500),uu=1),$o||G0(),uu};Gn.op=hn;st.cache=0;var on=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){uu||W0(Dn)||console.warn("Please gsap.registerPlugin(Observer)"),$o||G0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,y=n.onDrag,T=n.onPress,v=n.onRelease,M=n.onRight,S=n.onLeft,x=n.onUp,b=n.onDown,C=n.onChangeX,R=n.onChangeY,D=n.onChange,I=n.onToggleX,N=n.onToggleY,F=n.onHover,V=n.onHoverEnd,Q=n.onMove,k=n.ignoreCheck,J=n.isNormalizer,q=n.onGestureStart,P=n.onGestureEnd,de=n.onWheel,ve=n.onEnable,Ge=n.onDisable,$=n.onClick,_e=n.scrollSpeed,we=n.capture,Me=n.allowClicks,Y=n.lockAxis,ce=n.onLockAxis;this.target=a=ii(a)||Ss,this.vars=n,d&&(d=Dn.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,_e=_e||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(_i.getComputedStyle(Ko).lineHeight)||22);var Xe,be,ze,De,Ee,nt,Qe,Z=this,Ye=0,Le=0,rt=n.passive||!u&&n.passive!==!1,Ve=Hr(a,Gn),Mt=Hr(a,hn),Lt=Ve(),z=Mt(),mt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Zi[0]==="pointerdown",it=Sl(a),qe=a.ownerDocument||vs,xe=[0,0,0],xt=[0,0,0],B=0,ue=function(){return B=vl()},A=function(ge,ie){return(Z.event=ge)&&d&&zS(ge.target,d)||ie&&mt&&ge.pointerType!=="touch"||k&&k(ge,ie)},w=function(){Z._vx.reset(),Z._vy.reset(),be.pause(),h&&h(Z)},U=function(){var ge=Z.deltaX=U0(xe),ie=Z.deltaY=U0(xt),fe=Math.abs(ge)>=i,pe=Math.abs(ie)>=i;D&&(fe||pe)&&D(Z,ge,ie,xe,xt),fe&&(M&&Z.deltaX>0&&M(Z),S&&Z.deltaX<0&&S(Z),C&&C(Z),I&&Z.deltaX<0!=Ye<0&&I(Z),Ye=Z.deltaX,xe[0]=xe[1]=xe[2]=0),pe&&(b&&Z.deltaY>0&&b(Z),x&&Z.deltaY<0&&x(Z),R&&R(Z),N&&Z.deltaY<0!=Le<0&&N(Z),Le=Z.deltaY,xt[0]=xt[1]=xt[2]=0),(De||ze)&&(Q&&Q(Z),ze&&(p&&ze===1&&p(Z),y&&y(Z),ze=0),De=!1),nt&&!(nt=!1)&&ce&&ce(Z),Ee&&(de(Z),Ee=!1),Xe=0},ne=function(ge,ie,fe){xe[fe]+=ge,xt[fe]+=ie,Z._vx.update(ge),Z._vy.update(ie),c?Xe||(Xe=requestAnimationFrame(U)):U()},j=function(ge,ie){Y&&!Qe&&(Z.axis=Qe=Math.abs(ge)>Math.abs(ie)?"x":"y",nt=!0),Qe!=="y"&&(xe[2]+=ge,Z._vx.update(ge,!0)),Qe!=="x"&&(xt[2]+=ie,Z._vy.update(ie,!0)),c?Xe||(Xe=requestAnimationFrame(U)):U()},he=function(ge){if(!A(ge,1)){ge=yl(ge,u);var ie=ge.clientX,fe=ge.clientY,pe=ie-Z.x,se=fe-Z.y,Te=Z.isDragging;Z.x=ie,Z.y=fe,(Te||(pe||se)&&(Math.abs(Z.startX-ie)>=s||Math.abs(Z.startY-fe)>=s))&&(ze||(ze=Te?2:1),Te||(Z.isDragging=!0),j(pe,se))}},ae=Z.onPress=function(oe){A(oe,1)||oe&&oe.button||(Z.axis=Qe=null,be.pause(),Z.isPressed=!0,oe=yl(oe),Ye=Le=0,Z.startX=Z.x=oe.clientX,Z.startY=Z.y=oe.clientY,Z._vx.reset(),Z._vy.reset(),ni(J?a:qe,Zi[1],he,rt,!0),Z.deltaX=Z.deltaY=0,T&&T(Z))},H=Z.onRelease=function(oe){if(!A(oe,1)){ti(J?a:qe,Zi[1],he,!0);var ge=!isNaN(Z.y-Z.startY),ie=Z.isDragging,fe=ie&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),pe=yl(oe);!fe&&ge&&(Z._vx.reset(),Z._vy.reset(),u&&Me&&Dn.delayedCall(.08,function(){if(vl()-B>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if(qe.createEvent){var se=qe.createEvent("MouseEvents");se.initMouseEvent("click",!0,!0,_i,1,pe.screenX,pe.screenY,pe.clientX,pe.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(se)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,h&&ie&&!J&&be.restart(!0),ze&&U(),m&&ie&&m(Z),v&&v(Z,fe)}},G=function(ge){return ge.touches&&ge.touches.length>1&&(Z.isGesturing=!0)&&q(ge,Z.isDragging)},re=function(){return(Z.isGesturing=!1)||P(Z)},ye=function(ge){if(!A(ge)){var ie=Ve(),fe=Mt();ne((ie-Lt)*_e,(fe-z)*_e,1),Lt=ie,z=fe,h&&be.restart(!0)}},L=function(ge){if(!A(ge)){ge=yl(ge,u),de&&(Ee=!0);var ie=(ge.deltaMode===1?l:ge.deltaMode===2?_i.innerHeight:1)*g;ne(ge.deltaX*ie,ge.deltaY*ie,0),h&&!J&&be.restart(!0)}},ee=function(ge){if(!A(ge)){var ie=ge.clientX,fe=ge.clientY,pe=ie-Z.x,se=fe-Z.y;Z.x=ie,Z.y=fe,De=!0,h&&be.restart(!0),(pe||se)&&j(pe,se)}},le=function(ge){Z.event=ge,F(Z)},me=function(ge){Z.event=ge,V(Z)},Se=function(ge){return A(ge)||yl(ge,u)&&$(Z)};be=Z._dc=Dn.delayedCall(f||.25,w).pause(),Z.deltaX=Z.deltaY=0,Z._vx=fu(0,50,!0),Z._vy=fu(0,50,!0),Z.scrollX=Ve,Z.scrollY=Mt,Z.isDragging=Z.isGesturing=Z.isPressed=!1,z0(this),Z.enable=function(oe){return Z.isEnabled||(ni(it?qe:a,"scroll",Fd),o.indexOf("scroll")>=0&&ni(it?qe:a,"scroll",ye,rt,we),o.indexOf("wheel")>=0&&ni(a,"wheel",L,rt,we),(o.indexOf("touch")>=0&&B0||o.indexOf("pointer")>=0)&&(ni(a,Zi[0],ae,rt,we),ni(qe,Zi[2],H),ni(qe,Zi[3],H),Me&&ni(a,"click",ue,!0,!0),$&&ni(a,"click",Se),q&&ni(qe,"gesturestart",G),P&&ni(qe,"gestureend",re),F&&ni(a,to+"enter",le),V&&ni(a,to+"leave",me),Q&&ni(a,to+"move",ee)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=De=ze=!1,Z._vx.reset(),Z._vy.reset(),Lt=Ve(),z=Mt(),oe&&oe.type&&ae(oe),ve&&ve(Z)),Z},Z.disable=function(){Z.isEnabled&&(Yo.filter(function(oe){return oe!==Z&&Sl(oe.target)}).length||ti(it?qe:a,"scroll",Fd),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),ti(J?a:qe,Zi[1],he,!0)),ti(it?qe:a,"scroll",ye,we),ti(a,"wheel",L,we),ti(a,Zi[0],ae,we),ti(qe,Zi[2],H),ti(qe,Zi[3],H),ti(a,"click",ue,!0),ti(a,"click",Se),ti(qe,"gesturestart",G),ti(qe,"gestureend",re),ti(a,to+"enter",le),ti(a,to+"leave",me),ti(a,to+"move",ee),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Ge&&Ge(Z))},Z.kill=Z.revert=function(){Z.disable();var oe=Yo.indexOf(Z);oe>=0&&Yo.splice(oe,1),zr===Z&&(zr=0)},Yo.push(Z),J&&Sl(a)&&(zr=Z),Z.enable(_)},US(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();on.version="3.15.1";on.create=function(r){return new on(r)};on.register=W0;on.getAll=function(){return Yo.slice()};on.getById=function(r){return Yo.filter(function(e){return e.vars.id===r})[0]};H0()&&Dn.registerPlugin(on);var Ne,ea,ct,Ct,Pi,Et,Kd,Ru,Nl,Rl,bl,du,Wn,Iu,Vd,si,X0,q0,ta,l_,Od,c_,ri,Gd,u_,h_,Ms,Wd,$d,na,Zd,bs,Xd,Ud,pu=1,Xn=Date.now,Bd=Xn(),Hi=0,wl=0,Q0=function(e,t,n){var i=Ci(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Y0=function(e,t){return t&&(!Ci(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},HS=function r(){return wl&&requestAnimationFrame(r)},K0=function(){return Iu=1},$0=function(){return Iu=0},dr=function(e){return e},Tl=function(e){return Math.round(e*1e5)/1e5||0},f_=function(){return typeof window<"u"},d_=function(){return Ne||f_()&&(Ne=window.gsap)&&Ne.registerPlugin&&Ne},ao=function(e){return!!~Kd.indexOf(e)},p_=function(e){return(e==="Height"?Zd:ct["inner"+e])||Pi["client"+e]||Et["client"+e]},m_=function(e){return Vr(e,"getBoundingClientRect")||(ao(e)?function(){return Au.width=ct.innerWidth,Au.height=Zd,Au}:function(){return Gr(e)})},VS=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Vr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?p_(s):e["client"+s])||0}},GS=function(e,t){return!t||~Ji.indexOf(e)?m_(e):function(){return Au}},pr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Vr(e,n))?o()-m_(e)()[s]:ao(e)?(Pi[n]||Et[n])-p_(i):e[n]-e["offset"+i])},mu=function(e,t){for(var n=0;n<ta.length;n+=3)(!t||~t.indexOf(ta[n+1]))&&e(ta[n],ta[n+1],ta[n+2])},Ci=function(e){return typeof e=="string"},qn=function(e){return typeof e=="function"},El=function(e){return typeof e=="number"},no=function(e){return typeof e=="object"},Ml=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Zo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Jo=Math.abs,g_="left",__="top",Jd="right",jd="bottom",ro="width",so="height",Cl="Right",Pl="Left",Il="Top",Ll="Bottom",fn="padding",ki="margin",ra="Width",ep="Height",Sn="px",zi=function(e){return ct.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},WS=function(e){var t=zi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Z0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Gr=function(e,t){var n=t&&zi(e)[Vd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ne.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Cu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},x_=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},XS=function(e){return function(t){return Ne.utils.snap(x_(e),t)}},tp=function(e){var t=Ne.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},qS=function(e){return function(t,n){return tp(x_(e))(t,n.direction)}},gu=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},Cn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},Rn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},_u=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},J0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},xu={toggleActions:"play",anticipatePin:0},Pu={top:0,left:0,center:.5,bottom:1,right:1},bu=function(e,t){if(Ci(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Pu?Pu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},yu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=Ct.createElement("div"),_=ao(n)||Vr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?Et:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,T=y?c:u,v="border-color:"+T+";font-size:"+h+";color:"+T+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(v+=(i===hn?Jd:jd)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=v,g.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],wu(g,0,i,y),g},wu=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ra]=1,s["border"+a+ra]=0,s[n.p]=t+"px",Ne.set(e,s)},lt=[],qd={},Fl,j0=function(){return Xn()-Hi>34&&(Fl||(Fl=requestAnimationFrame(Wr)))},jo=function(){(!ri||!ri.isPressed||ri.startX>Et.clientWidth)&&(st.cache++,ri?Fl||(Fl=requestAnimationFrame(Wr)):Wr(),Hi||co("scrollStart"),Hi=Xn())},kd=function(){h_=ct.innerWidth,u_=ct.innerHeight},Al=function(e){st.cache++,(e===!0||!Wn&&!c_&&!Ct.fullscreenElement&&!Ct.webkitFullscreenElement&&(!Gd||h_!==ct.innerWidth||Math.abs(ct.innerHeight-u_)>ct.innerHeight*.25))&&Ru.restart(!0)},lo={},QS=[],y_=function r(){return Rn(et,"scrollEnd",r)||io(!0)},co=function(e){return lo[e]&&lo[e].map(function(t){return t()})||QS},Ri=[],v_=function(e){for(var t=0;t<Ri.length;t+=5)(!e||Ri[t+4]&&Ri[t+4].query===e)&&(Ri[t].style.cssText=Ri[t+1],Ri[t].getBBox&&Ri[t].setAttribute("transform",Ri[t+2]||""),Ri[t+3].uncache=1)},S_=function(){st.cache++,st.forEach(function(e){return qn(e)&&(e.rec=e())})},np=function(e,t){var n;for(si=0;si<lt.length;si++)n=lt[si],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));bs=!0,t&&v_(t),t||co("revert")},M_=function(e,t){st.cache++,(t||!oi)&&st.forEach(function(n){return qn(n)&&n.cacheID++&&(n.rec=0)}),Ci(e)&&($d=e,ct.history.scrollRestoration!==e&&(ct.history.scrollRestoration=e))},oi,oo=0,e_,YS=function(){if(e_!==oo){var e=e_=oo;requestAnimationFrame(function(){return e===oo&&io(!0)})}},b_=function(){Et.appendChild(na),Zd=!ri&&na.offsetHeight||ct.innerHeight,Et.removeChild(na)},t_=function(e){return Nl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},io=function(e,t){if(Pi=Ct.documentElement,Et=Ct.body,Kd=[ct,Ct,Pi,Et],Hi&&!e&&!bs){Cn(et,"scrollEnd",y_);return}b_(),oi=et.isRefreshing=!0,bs||S_();var n=co("refreshInit");l_&&et.sort(),t||np(),st.forEach(function(i){qn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),lt.slice(0).forEach(function(i){return i.refresh()}),bs=!1,lt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Xd=1,t_(!0),lt.forEach(function(i){var s=pr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),t_(!1),Xd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),st.forEach(function(i){qn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),M_($d,1),Ru.pause(),oo++,oi=2,Wr(2),lt.forEach(function(i){return qn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),oi=et.isRefreshing=!1,co("refresh")},Qd=0,Tu=1,Dl,Wr=function(e){if(e===2||!oi&&!bs){et.isUpdating=!0,Dl&&Dl.update(0);var t=lt.length,n=Xn(),i=n-Bd>=50,s=t&&lt[0].scroll();if(Tu=Qd>s?-1:1,oi||(Qd=s),i&&(Hi&&!Iu&&n-Hi>200&&(Hi=0,co("scrollEnd")),bl=Bd,Bd=n),Tu<0){for(si=t;si-- >0;)lt[si]&&lt[si].update(0,i);Tu=1}else for(si=0;si<t;si++)lt[si]&&lt[si].update(0,i);et.isUpdating=!1}Fl=0},Yd=[g_,__,jd,Jd,ki+Ll,ki+Cl,ki+Il,ki+Pl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Eu=Yd.concat([ro,so,"boxSizing","max"+ra,"max"+ep,"position",ki,fn,fn+Il,fn+Cl,fn+Ll,fn+Pl]),KS=function(e,t,n){ia(n);var i=e._gsap;if(i.spacerIsNative)ia(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},zd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Yd.length,o=t.style,a=e.style,l;s--;)l=Yd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[jd]=a[Jd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ro]=Cu(e,Gn)+Sn,o[so]=Cu(e,hn)+Sn,o[fn]=a[ki]=a[__]=a[g_]="0",ia(i),a[ro]=a["max"+ra]=n[ro],a[so]=a["max"+ep]=n[so],a[fn]=n[fn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},$S=/([A-Z])/g,ia=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Ne.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace($S,"-$1").toLowerCase())}},vu=function(e){for(var t=Eu.length,n=e.style,i=[],s=0;s<t;s++)i.push(Eu[s],n[Eu[s]]);return i.t=e,i},ZS=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Au={left:0,top:0},n_=function(e,t,n,i,s,o,a,l,c,u,h,f,d,g){qn(e)&&(e=e(l)),Ci(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?bu("0"+e.substr(3),n):0));var _=d?d.time():0,p,m,y;if(d&&d.seek(0),isNaN(e)||(e=+e),El(e))d&&(e=Ne.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&wu(a,n,i,!0);else{qn(t)&&(t=t(l));var T=(e||"0").split(" "),v,M,S,x;y=ii(t,l)||Et,v=Gr(y)||{},(!v||!v.left&&!v.top)&&zi(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Gr(y),x?y.style.display=x:y.style.removeProperty("display")),M=bu(T[0],v[i.d]),S=bu(T[1]||"0",n),e=v[i.p]-c[i.p]-u+M+s-S,a&&wu(a,S,i,n-S<20||a._isStart&&S>20),n-=n-S}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var b=e+n,C=o._isStart;p="scroll"+i.d2,wu(o,b,i,C&&b>20||!C&&(h?Math.max(Et[p],Pi[p]):o.parentNode[p])<=b+1),h&&(c=Gr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Sn))}return d&&y&&(p=Gr(y),d.seek(f),m=Gr(y),d._caScrollDist=p[i.p]-m[i.p],e=e/d._caScrollDist*f),d&&d.seek(_),d?e:Math.round(e)},JS=/(webkit|moz|length|cssText|inset)/i,i_=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Et){e._stOrig=s.cssText,a=zi(e);for(o in a)!+o&&!JS.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Ne.core.getCache(e).uncache=1,t.appendChild(e)}},w_=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Su=function(e,t,n){var i={};i[t.p]="+="+n,Ne.set(e,i)},r_=function(e,t){var n=Hr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,g={};c=c||n();var _=w_(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){st.cache++,o.tween&&Wr()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Ne.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Cn(e,"wheel",n.wheelHandler),et.isTouch&&Cn(e,"touchmove",n.wheelHandler),s},et=(function(){function r(t,n){ea||r.register(Ne)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Wd(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!wl){this.update=this.refresh=this.kill=dr;return}n=Z0(Ci(n)||El(n)||n.nodeType?{trigger:n}:n,xu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,T=s.once,v=s.snap,M=s.pinReparent,S=s.pinSpacer,x=s.containerAnimation,b=s.fastScrollEnd,C=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Gn:hn,D=!h&&h!==0,I=ii(n.scroller||ct),N=Ne.core.getCache(I),F=ao(I),V=("pinType"in n?n.pinType:Vr(I,"pinType")||F&&"fixed")==="fixed",Q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=D&&n.toggleActions.split(" "),J="markers"in n?n.markers:xu.markers,q=F?0:parseFloat(zi(I)["border"+R.p2+ra])||0,P=this,de=n.onRefreshInit&&function(){return n.onRefreshInit(P)},ve=VS(I,F,R),Ge=GS(I,F),$=0,_e=0,we=0,Me=Hr(I,R),Y,ce,Xe,be,ze,De,Ee,nt,Qe,Z,Ye,Le,rt,Ve,Mt,Lt,z,mt,it,qe,xe,xt,B,ue,A,w,U,ne,j,he,ae,H,G,re,ye,L,ee,le,me;if(P._startClamp=P._endClamp=!1,P._dir=R,p*=45,P.scroller=I,P.scroll=x?x.time.bind(x):Me,be=Me(),bs&&Me.rec==null&&(Me.rec=be),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(l_=1,n.refreshPriority===-9999&&(Dl=P)),N.tweenScroll=N.tweenScroll||{top:r_(I,hn),left:r_(I,Gn)},P.tweenTo=Y=N.tweenScroll[R.p],P.scrubDuration=function(fe){G=El(fe)&&fe,G?H?H.duration(fe):H=Ne.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:G,paused:!0,onComplete:function(){return m&&m(P)}}):(H&&H.progress(1).kill(),H=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(h),he=0,l||(l=i.vars.id)),v&&((!no(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Et.style&&Ne.set(F?[Et,Pi]:I,{scrollBehavior:"auto"}),st.forEach(function(fe){return qn(fe)&&fe.target===(F?Ct.scrollingElement||Pi:I)&&(fe.smooth=!1)}),Xe=qn(v.snapTo)?v.snapTo:v.snapTo==="labels"?XS(i):v.snapTo==="labelsDirectional"?qS(i):v.directional!==!1?function(fe,pe){return tp(v.snapTo)(fe,Xn()-_e<500?0:pe.direction)}:Ne.utils.snap(v.snapTo),re=v.duration||{min:.1,max:2},re=no(re)?Rl(re.min,re.max):Rl(re,re),ye=Ne.delayedCall(v.delay||G/2||.1,function(){var fe=Me(),pe=Xn()-_e<500,se=Y.tween;if((pe||Math.abs(P.getVelocity())<10)&&!se&&!Iu&&$!==fe){var Te=(fe-De)/Ve,at=i&&!D?i.totalProgress():Te,$e=pe?0:(at-ae)/(Xn()-bl)*1e3||0,Gt=Ne.utils.clamp(-Te,1-Te,Jo($e/2)*$e/.185),cn=Te+(v.inertia===!1?0:Gt),Wt,Dt,Tt=v,gn=Tt.onStart,Nt=Tt.onInterrupt,Un=Tt.onComplete;if(Wt=Xe(cn,P),El(Wt)||(Wt=cn),Dt=Math.max(0,Math.round(De+Wt*Ve)),fe<=Ee&&fe>=De&&Dt!==fe){if(se&&!se._initted&&se.data<=Jo(Dt-fe))return;v.inertia===!1&&(Gt=Wt-Te),Y(Dt,{duration:re(Jo(Math.max(Jo(cn-at),Jo(Wt-at))*.185/$e/.05||0)),ease:v.ease||"power3",data:Jo(Dt-fe),onInterrupt:function(){return ye.restart(!0)&&Nt&&Zo(P,Nt)},onComplete:function(){P.update(),$=Me(),i&&!D&&(H?H.resetTo("totalProgress",Wt,i._tTime/i._tDur):i.progress(Wt)),he=ae=i&&!D?i.totalProgress():P.progress,y&&y(P),Un&&Zo(P,Un)}},fe,Gt*Ve,Dt-fe-Gt*Ve),gn&&Zo(P,gn,Y.tween)}}else P.isActive&&$!==fe&&ye.restart(!0)}).pause()),l&&(qd[l]=P),f=P.trigger=ii(f||d!==!0&&d),me=f&&f._gsap&&f._gsap.stRevert,me&&(me=me(P)),d=d===!0?f:ii(d),Ci(a)&&(a={targets:f,className:a}),d&&(g===!1||g===ki||(g=!g&&d.parentNode&&d.parentNode.style&&zi(d.parentNode).display==="flex"?!1:fn),P.pin=d,ce=Ne.core.getCache(d),ce.spacer?Mt=ce.pinState:(S&&(S=ii(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),ce.spacerIsNative=!!S,S&&(ce.spacerState=vu(S))),ce.spacer=mt=S||Ct.createElement("div"),mt.classList.add("pin-spacer"),l&&mt.classList.add("pin-spacer-"+l),ce.pinState=Mt=vu(d)),n.force3D!==!1&&Ne.set(d,{force3D:!0}),P.spacer=mt=ce.spacer,j=zi(d),ue=j[g+R.os2],qe=Ne.getProperty(d),xe=Ne.quickSetter(d,R.a,Sn),zd(d,mt,j),z=vu(d)),J){Le=no(J)?Z0(J,J0):J0,Z=yu("scroller-start",l,I,R,Le,0),Ye=yu("scroller-end",l,I,R,Le,0,Z),it=Z["offset"+R.op.d2];var Se=ii(Vr(I,"content")||I);nt=this.markerStart=yu("start",l,Se,R,Le,it,0,x),Qe=this.markerEnd=yu("end",l,Se,R,Le,it,0,x),x&&(le=Ne.quickSetter([nt,Qe],R.a,Sn)),!V&&!(Ji.length&&Vr(I,"fixedMarkers")===!0)&&(WS(F?Et:I),Ne.set([Z,Ye],{force3D:!0}),w=Ne.quickSetter(Z,R.a,Sn),ne=Ne.quickSetter(Ye,R.a,Sn))}if(x){var oe=x.vars.onUpdate,ge=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),oe&&oe.apply(x,ge||[])})}if(P.previous=function(){return lt[lt.indexOf(P)-1]},P.next=function(){return lt[lt.indexOf(P)+1]},P.revert=function(fe,pe){if(!pe)return P.kill(!0);var se=fe!==!1||!P.enabled,Te=Wn;se!==P.isReverted&&(se&&(L=Math.max(Me(),P.scroll.rec||0),we=P.progress,ee=i&&i.progress()),nt&&[nt,Qe,Z,Ye].forEach(function(at){return at.style.display=se?"none":"block"}),se&&(Wn=P,P.update(se)),d&&(!M||!P.isActive)&&(se?KS(d,mt,Mt):zd(d,mt,zi(d),A)),se||P.update(se),Wn=Te,P.isReverted=se)},P.refresh=function(fe,pe,se,Te){if(!((Wn||!P.enabled)&&!pe)){if(d&&fe&&Hi){Cn(r,"scrollEnd",y_);return}!oi&&de&&de(P),Wn=P,Y.tween&&!se&&(Y.tween.kill(),Y.tween=0),H&&H.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(X){return X.vars.immediateRender&&X.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var at=ve(),$e=Ge(),Gt=x?x.duration():pr(I,R),cn=Ve<=.01||!Ve,Wt=0,Dt=Te||0,Tt=no(se)?se.end:n.end,gn=n.endTrigger||f,Nt=no(se)?se.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),Un=P.pinnedContainer=n.pinnedContainer&&ii(n.pinnedContainer,P),Mi=f&&Math.max(0,lt.indexOf(P))||0,en=Mi,un,_n,bi,Uo,xn,tn,Fi,il,Hc,cs,E,O,te;for(J&&no(se)&&(O=Ne.getProperty(Z,R.p),te=Ne.getProperty(Ye,R.p));en-- >0;)tn=lt[en],tn.end||tn.refresh(0,1)||(Wn=P),Fi=tn.pin,Fi&&(Fi===f||Fi===d||Fi===Un)&&!tn.isReverted&&(cs||(cs=[]),cs.unshift(tn),tn.revert(!0,!0)),tn!==lt[en]&&(Mi--,en--);for(qn(Nt)&&(Nt=Nt(P)),Nt=Q0(Nt,"start",P),De=n_(Nt,f,at,R,Me(),nt,Z,P,$e,q,V,Gt,x,P._startClamp&&"_startClamp")||(d?-.001:0),qn(Tt)&&(Tt=Tt(P)),Ci(Tt)&&!Tt.indexOf("+=")&&(~Tt.indexOf(" ")?Tt=(Ci(Nt)?Nt.split(" ")[0]:"")+Tt:(Wt=bu(Tt.substr(2),at),Tt=Ci(Nt)?Nt:(x?Ne.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,De):De)+Wt,gn=f)),Tt=Q0(Tt,"end",P),Ee=Math.max(De,n_(Tt||(gn?"100% 0":Gt),gn,at,R,Me()+Wt,Qe,Ye,P,$e,q,V,Gt,x,P._endClamp&&"_endClamp"))||-.001,Wt=0,en=Mi;en--;)tn=lt[en]||{},Fi=tn.pin,Fi&&tn.start-tn._pinPush<=De&&!x&&tn.end>0&&(un=tn.end-(P._startClamp?Math.max(0,tn.start):tn.start),(Fi===f&&tn.start-tn._pinPush<De||Fi===Un)&&isNaN(Nt)&&(Wt+=un*(1-tn.progress)),Fi===d&&(Dt+=un));if(De+=Wt,Ee+=Wt,P._startClamp&&(P._startClamp+=Wt),P._endClamp&&!oi&&(P._endClamp=Ee||-.001,Ee=Math.min(Ee,pr(I,R))),Ve=Ee-De||(De-=.01)&&.001,cn&&(we=Ne.utils.clamp(0,1,Ne.utils.normalize(De,Ee,L))),P._pinPush=Dt,nt&&Wt&&(un={},un[R.a]="+="+Wt,Un&&(un[R.p]="-="+Me()),Ne.set([nt,Qe],un)),d&&!(Xd&&P.end>=pr(I,R)))un=zi(d),Uo=R===hn,bi=Me(),xt=parseFloat(qe(R.a))+Dt,!Gt&&Ee>1&&(E=(F?Ct.scrollingElement||Pi:I).style,E={style:E,value:E["overflow"+R.a.toUpperCase()]},F&&zi(Et)["overflow"+R.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+R.a.toUpperCase()]="scroll")),zd(d,mt,un),z=vu(d),_n=Gr(d,!0),il=V&&Hr(I,Uo?Gn:hn)(),g?(A=[g+R.os2,Ve+Dt+Sn],A.t=mt,en=g===fn?Cu(d,R)+Ve+Dt:0,en&&(A.push(R.d,en+Sn),mt.style.flexBasis!=="auto"&&(mt.style.flexBasis=en+Sn)),ia(A),Un&&lt.forEach(function(X){X.pin===Un&&X.vars.pinSpacing!==!1&&(X._subPinOffset=!0)}),V&&Me(L)):(en=Cu(d,R),en&&mt.style.flexBasis!=="auto"&&(mt.style.flexBasis=en+Sn)),V&&(xn={top:_n.top+(Uo?bi-De:il)+Sn,left:_n.left+(Uo?il:bi-De)+Sn,boxSizing:"border-box",position:"fixed"},xn[ro]=xn["max"+ra]=Math.ceil(_n.width)+Sn,xn[so]=xn["max"+ep]=Math.ceil(_n.height)+Sn,xn[ki]=xn[ki+Il]=xn[ki+Cl]=xn[ki+Ll]=xn[ki+Pl]="0",xn[fn]=un[fn],xn[fn+Il]=un[fn+Il],xn[fn+Cl]=un[fn+Cl],xn[fn+Ll]=un[fn+Ll],xn[fn+Pl]=un[fn+Pl],Lt=ZS(Mt,xn,M),oi&&Me(0)),i?(Hc=i._initted,Od(1),i.render(i.duration(),!0,!0),B=qe(R.a)-xt+Ve+Dt,U=Math.abs(Ve-B)>1,V&&U&&Lt.splice(Lt.length-2,2),i.render(0,!0,!0),Hc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Od(0)):B=Ve,E&&(E.value?E.style["overflow"+R.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+R.a));else if(f&&Me()&&!x)for(_n=f.parentNode;_n&&_n!==Et;)_n._pinOffset&&(De-=_n._pinOffset,Ee-=_n._pinOffset),_n=_n.parentNode;cs&&cs.forEach(function(X){return X.revert(!1,!0)}),P.start=De,P.end=Ee,be=ze=oi?L:Me(),!x&&!oi&&!bs&&(be<L&&Me(L),P.scroll.rec=0),P.revert(!1,!0),_e=Xn(),ye&&($=-1,ye.restart(!0)),Wn=0,i&&D&&(i._initted||ee)&&i.progress()!==ee&&i.progress(ee||0,!0).render(i.time(),!0,!0),(cn||we!==P.progress||x||_||i&&!i._initted)&&(i&&!D&&(i._initted||we||i.vars.immediateRender!==!1)&&i.totalProgress(x&&De<-.001&&!we?Ne.utils.normalize(De,Ee,0):we,!0),P.progress=cn||(be-De)/Ve===we?0:we),d&&g&&(mt._pinOffset=Math.round(P.progress*B)),H&&H.invalidate(),isNaN(O)||(O-=Ne.getProperty(Z,R.p),te-=Ne.getProperty(Ye,R.p),Su(Z,R,O),Su(nt,R,O-(Te||0)),Su(Ye,R,te),Su(Qe,R,te-(Te||0))),cn&&!oi&&P.update(),u&&!oi&&!rt&&(rt=!0,u(P),rt=!1)}},P.getVelocity=function(){return(Me()-ze)/(Xn()-bl)*1e3||0},P.endAnimation=function(){Ml(P.callbackAnimation),i&&(H?H.progress(1):i.paused()?D||Ml(i,P.direction<0,1):Ml(i,i.reversed()))},P.labelToScroll=function(fe){return i&&i.labels&&(De||P.refresh()||De)+i.labels[fe]/i.duration()*Ve||0},P.getTrailing=function(fe){var pe=lt.indexOf(P),se=P.direction>0?lt.slice(0,pe).reverse():lt.slice(pe+1);return(Ci(fe)?se.filter(function(Te){return Te.vars.preventOverlaps===fe}):se).filter(function(Te){return P.direction>0?Te.end<=De:Te.start>=Ee})},P.update=function(fe,pe,se){if(!(x&&!se&&!fe)){var Te=oi===!0?L:P.scroll(),at=fe?0:(Te-De)/Ve,$e=at<0?0:at>1?1:at||0,Gt=P.progress,cn,Wt,Dt,Tt,gn,Nt,Un,Mi;if(pe&&(ze=be,be=x?Me():Te,v&&(ae=he,he=i&&!D?i.totalProgress():$e)),p&&d&&!Wn&&!pu&&Hi&&(!$e&&De<Te+(Te-ze)/(Xn()-bl)*p?$e=1e-4:$e===1&&Ee>Te+(Te-ze)/(Xn()-bl)*p&&($e=.9999)),$e!==Gt&&P.enabled){if(cn=P.isActive=!!$e&&$e<1,Wt=!!Gt&&Gt<1,Nt=cn!==Wt,gn=Nt||!!$e!=!!Gt,P.direction=$e>Gt?1:-1,P.progress=$e,gn&&!Wn&&(Dt=$e&&!Gt?0:$e===1?1:Gt===1?2:3,D&&(Tt=!Nt&&k[Dt+1]!=="none"&&k[Dt+1]||k[Dt],Mi=i&&(Tt==="complete"||Tt==="reset"||Tt in i))),C&&(Nt||Mi)&&(Mi||h||!i)&&(qn(C)?C(P):P.getTrailing(C).forEach(function(bi){return bi.endAnimation()})),D||(H&&!Wn&&!pu?(H._dp._time-H._start!==H._time&&H.render(H._dp._time-H._start),H.resetTo?H.resetTo("totalProgress",$e,i._tTime/i._tDur):(H.vars.totalProgress=$e,H.invalidate().restart())):i&&i.totalProgress($e,!!(Wn&&(_e||fe)))),d){if(fe&&g&&(mt.style[g+R.os2]=ue),!V)xe(Tl(xt+B*$e));else if(gn){if(Un=!fe&&$e>Gt&&Ee+1>Te&&Te+1>=pr(I,R),M)if(!fe&&(cn||Un)){var en=Gr(d,!0),un=Te-De;i_(d,Et,en.top+(R===hn?un:0)+Sn,en.left+(R===hn?0:un)+Sn)}else i_(d,mt);ia(cn||Un?Lt:z),U&&$e<1&&cn||xe(xt+($e===1&&!Un?B:0))}}v&&!Y.tween&&!Wn&&!pu&&ye.restart(!0),a&&(Nt||T&&$e&&($e<1||!Ud))&&Nl(a.targets).forEach(function(bi){return bi.classList[cn||T?"add":"remove"](a.className)}),o&&!D&&!fe&&o(P),gn&&!Wn?(D&&(Mi&&(Tt==="complete"?i.pause().totalProgress(1):Tt==="reset"?i.restart(!0).pause():Tt==="restart"?i.restart(!0):i[Tt]()),o&&o(P)),(Nt||!Ud)&&(c&&Nt&&Zo(P,c),Q[Dt]&&Zo(P,Q[Dt]),T&&($e===1?P.kill(!1,1):Q[Dt]=0),Nt||(Dt=$e===1?1:3,Q[Dt]&&Zo(P,Q[Dt]))),b&&!cn&&Math.abs(P.getVelocity())>(El(b)?b:2500)&&(Ml(P.callbackAnimation),H?H.progress(1):Ml(i,Tt==="reverse"?1:!$e,1))):D&&o&&!Wn&&o(P)}if(ne){var _n=x?Te/x.duration()*(x._caScrollDist||0):Te;w(_n+(Z._isFlipped?1:0)),ne(_n)}le&&le(-Te/x.duration()*(x._caScrollDist||0))}},P.enable=function(fe,pe){P.enabled||(P.enabled=!0,Cn(I,"resize",Al),F||Cn(I,"scroll",jo),de&&Cn(r,"refreshInit",de),fe!==!1&&(P.progress=we=0,be=ze=$=Me()),pe!==!1&&P.refresh())},P.getTween=function(fe){return fe&&Y?Y.tween:H},P.setPositions=function(fe,pe,se,Te){if(x){var at=x.scrollTrigger,$e=x.duration(),Gt=at.end-at.start;fe=at.start+Gt*fe/$e,pe=at.start+Gt*pe/$e}P.refresh(!1,!1,{start:Y0(fe,se&&!!P._startClamp),end:Y0(pe,se&&!!P._endClamp)},Te),P.update()},P.adjustPinSpacing=function(fe){if(A&&fe){var pe=A.indexOf(R.d)+1;A[pe]=parseFloat(A[pe])+fe+Sn,A[1]=parseFloat(A[1])+fe+Sn,ia(A)}},P.disable=function(fe,pe){if(fe!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,pe||H&&H.pause(),L=0,ce&&(ce.uncache=1),de&&Rn(r,"refreshInit",de),ye&&(ye.pause(),Y.tween&&Y.tween.kill()&&(Y.tween=0)),!F)){for(var se=lt.length;se--;)if(lt[se].scroller===I&&lt[se]!==P)return;Rn(I,"resize",Al),F||Rn(I,"scroll",jo)}},P.kill=function(fe,pe){P.disable(fe,pe),H&&!pe&&H.kill(),l&&delete qd[l];var se=lt.indexOf(P);se>=0&&lt.splice(se,1),se===si&&Tu>0&&si--,se=0,lt.forEach(function(Te){return Te.scroller===P.scroller&&(se=1)}),se||oi||bs||(P.scroll.rec=0),i&&(i.scrollTrigger=null,fe&&i.revert({kill:!1}),pe||i.kill()),nt&&[nt,Qe,Z,Ye].forEach(function(Te){return Te.parentNode&&Te.parentNode.removeChild(Te)}),Dl===P&&(Dl=0),d&&(ce&&(ce.uncache=1),se=0,lt.forEach(function(Te){return Te.pin===d&&se++}),se||(ce.spacer=0)),n.onKill&&n.onKill(P)},lt.push(P),P.enable(!1,!1),me&&me(P),i&&i.add&&!Ve){var ie=P.update;P.update=function(){P.update=ie,st.cache++,De||Ee||P.refresh()},Ne.delayedCall(.01,P.update),Ve=.01,De=Ee=0}else P.refresh();d&&YS()},r.register=function(n){return ea||(Ne=n||d_(),f_()&&window.document&&r.enable(),ea=wl),ea},r.defaults=function(n){if(n)for(var i in n)xu[i]=n[i];return xu},r.disable=function(n,i){wl=0,lt.forEach(function(o){return o[i?"kill":"disable"](n)}),Rn(ct,"wheel",jo),Rn(Ct,"scroll",jo),clearInterval(du),Rn(Ct,"touchcancel",dr),Rn(Et,"touchstart",dr),gu(Rn,Ct,"pointerdown,touchstart,mousedown",K0),gu(Rn,Ct,"pointerup,touchend,mouseup",$0),Ru.kill(),mu(Rn);for(var s=0;s<st.length;s+=3)_u(Rn,st[s],st[s+1]),_u(Rn,st[s],st[s+2])},r.enable=function(){if(ct=window,Ct=document,Pi=Ct.documentElement,Et=Ct.body,Ne){if(Nl=Ne.utils.toArray,Rl=Ne.utils.clamp,Wd=Ne.core.context||dr,Od=Ne.core.suppressOverwrites||dr,$d=ct.history.scrollRestoration||"auto",Qd=ct.pageYOffset||0,Ne.core.globals("ScrollTrigger",r),Et){wl=1,na=document.createElement("div"),na.style.height="100vh",na.style.position="absolute",b_(),HS(),on.register(Ne),r.isTouch=on.isTouch,Ms=on.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Gd=on.isTouch===1,Cn(ct,"wheel",jo),Kd=[ct,Ct,Pi,Et],Ne.matchMedia?(r.matchMedia=function(u){var h=Ne.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},Ne.addEventListener("matchMediaInit",function(){S_(),np()}),Ne.addEventListener("matchMediaRevert",function(){return v_()}),Ne.addEventListener("matchMedia",function(){io(0,1),co("matchMedia")}),Ne.matchMedia().add("(orientation: portrait)",function(){return kd(),kd})):console.warn("Requires GSAP 3.11.0 or later"),kd(),Cn(Ct,"scroll",jo);var n=Et.hasAttribute("style"),i=Et.style,s=i.borderTopStyle,o=Ne.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Gr(Et),hn.m=Math.round(a.top+hn.sc())||0,Gn.m=Math.round(a.left+Gn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Et.setAttribute("style",""),Et.removeAttribute("style")),du=setInterval(j0,250),Ne.delayedCall(.5,function(){return pu=0}),Cn(Ct,"touchcancel",dr),Cn(Et,"touchstart",dr),gu(Cn,Ct,"pointerdown,touchstart,mousedown",K0),gu(Cn,Ct,"pointerup,touchend,mouseup",$0),Vd=Ne.utils.checkPrefix("transform"),Eu.push(Vd),ea=Xn(),Ru=Ne.delayedCall(.2,io).pause(),ta=[Ct,"visibilitychange",function(){var u=ct.innerWidth,h=ct.innerHeight;Ct.hidden?(X0=u,q0=h):(X0!==u||q0!==h)&&Al()},Ct,"DOMContentLoaded",io,ct,"load",io,ct,"resize",Al],mu(Cn),lt.forEach(function(u){return u.enable(0,1)}),l=0;l<st.length;l+=3)_u(Rn,st[l],st[l+1]),_u(Rn,st[l],st[l+2])}else if(Ct){var c=function u(){r.enable(),Ct.removeEventListener("DOMContentLoaded",u)};Ct.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Ud=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(du)||(du=i)&&setInterval(j0,i),"ignoreMobileResize"in n&&(Gd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(mu(Rn)||mu(Cn,n.autoRefreshEvents||"none"),c_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=ii(n),o=st.indexOf(s),a=ao(s);~o&&st.splice(o,a?6:2),i&&(a?Ji.unshift(ct,i,Et,i,Pi,i):Ji.unshift(s,i))},r.clearMatchMedia=function(n){lt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Ci(n)?ii(n):n).getBoundingClientRect(),a=o[s?ro:so]*i||0;return s?o.right-a>0&&o.left+a<ct.innerWidth:o.bottom-a>0&&o.top+a<ct.innerHeight},r.positionInViewport=function(n,i,s){Ci(n)&&(n=ii(n));var o=n.getBoundingClientRect(),a=o[s?ro:so],l=i==null?a/2:i in Pu?Pu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ct.innerWidth:(o.top+l)/ct.innerHeight},r.killAll=function(n){if(lt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=lo.killAll||[];lo={},i.forEach(function(s){return s()})}},r})();et.version="3.15.1";et.saveStyles=function(r){return r?Nl(r).forEach(function(e){if(e&&e.style){var t=Ri.indexOf(e);t>=0&&Ri.splice(t,5),Ri.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ne.core.getCache(e),Wd())}}):Ri};et.revert=function(r,e){return np(!r,e)};et.create=function(r,e){return new et(r,e)};et.refresh=function(r){return r?Al(!0):(ea||et.register())&&io(!0)};et.update=function(r){return++st.cache&&Wr(r===!0?2:0)};et.clearScrollMemory=M_;et.maxScroll=function(r,e){return pr(r,e?Gn:hn)};et.getScrollFunc=function(r,e){return Hr(ii(r),e?Gn:hn)};et.getById=function(r){return qd[r]};et.getAll=function(){return lt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};et.isScrolling=function(){return!!Hi};et.snapDirectional=tp;et.addEventListener=function(r,e){var t=lo[r]||(lo[r]=[]);~t.indexOf(e)||t.push(e)};et.removeEventListener=function(r,e){var t=lo[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};et.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],f=[],d=Ne.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&qn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return qn(s)&&(s=s(),Cn(et,"refresh",function(){return s=e.batchMax()})),Nl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(et.create(c))}),t};var s_=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Hd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(on.isTouch?" pinch-zoom":""):"none",e===Pi&&r(Et,t)},Mu={auto:1,scroll:1},jS=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ne.core.getCache(s),a=Xn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Et&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Mu[(l=zi(s)).overflowY]||Mu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ao(s)&&(Mu[(l=zi(s)).overflowY]||Mu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},T_=function(e,t,n,i){return on.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&jS,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Cn(Ct,on.eventTypes[0],a_,!1,!0)},onDisable:function(){return Rn(Ct,on.eventTypes[0],a_,!0)}})},eM=/(input|label|select|textarea)/i,o_,a_=function(e){var t=eM.test(e.target.tagName);(t||o_)&&(e._gsapAllow=!0,o_=t)},tM=function(e){no(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=ii(e.target)||Pi,u=Ne.core.globals().ScrollSmoother,h=u&&u.get(),f=Ms&&(e.content&&ii(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=Hr(c,hn),g=Hr(c,Gn),_=1,p=(on.isTouch&&ct.visualViewport?ct.visualViewport.scale*ct.visualViewport.width:ct.outerWidth)/ct.innerWidth,m=0,y=qn(i)?function(){return i(a)}:function(){return i||2.8},T,v,M=T_(c,e.type,!0,s),S=function(){return v=!1},x=dr,b=dr,C=function(){l=pr(c,hn),b=Rl(Ms?1:0,l),n&&(x=Rl(0,pr(c,Gn))),T=oo},R=function(){f._gsap.y=Tl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},D=function(){if(v){requestAnimationFrame(S);var J=Tl(a.deltaY/2),q=b(d.v-J);if(f&&q!==d.v+d.offset){d.offset=q-d.v;var P=Tl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",d.cacheID=st.cache,Wr()}return!0}d.offset&&R(),v=!0},I,N,F,V,Q=function(){C(),I.isActive()&&I.vars.scrollY>l&&(d()>l?I.progress(1)&&d(l):I.resetTo("scrollY",l))};return f&&Ne.set(f,{y:"+=0"}),e.ignoreCheck=function(k){return Ms&&k.type==="touchmove"&&D(k)||_>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){v=!1;var k=_;_=Tl((ct.visualViewport&&ct.visualViewport.scale||1)/p),I.pause(),k!==_&&Hd(c,_>1.01?!0:n?!1:"x"),N=g(),F=d(),C(),T=oo},e.onRelease=e.onGestureStart=function(k,J){if(d.offset&&R(),!J)V.restart(!0);else{st.cache++;var q=y(),P,de;n&&(P=g(),de=P+q*.05*-k.velocityX/.227,q*=s_(g,P,de,pr(c,Gn)),I.vars.scrollX=x(de)),P=d(),de=P+q*.05*-k.velocityY/.227,q*=s_(d,P,de,pr(c,hn)),I.vars.scrollY=b(de),I.invalidate().duration(q).play(.01),(Ms&&I.vars.scrollY>=l||P>=l-1)&&Ne.to({},{onUpdate:Q,duration:q})}o&&o(k)},e.onWheel=function(){I._ts&&I.pause(),Xn()-m>1e3&&(T=0,m=Xn())},e.onChange=function(k,J,q,P,de){if(oo!==T&&C(),J&&n&&g(x(P[2]===J?N+(k.startX-k.x):g()+J-P[1])),q){d.offset&&R();var ve=de[2]===q,Ge=ve?F+k.startY-k.y:d()+q-de[1],$=b(Ge);ve&&Ge!==$&&(F+=$-Ge),d($)}(q||J)&&Wr()},e.onEnable=function(){Hd(c,n?!1:"x"),et.addEventListener("refresh",Q),Cn(ct,"resize",Q),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),M.enable()},e.onDisable=function(){Hd(c,!0),Rn(ct,"resize",Q),et.removeEventListener("refresh",Q),M.kill()},e.lockAxis=e.lockAxis!==!1,a=new on(e),a.iOS=Ms,Ms&&!d()&&d(1),Ms&&Ne.ticker.add(dr),V=a._dc,I=Ne.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:w_(d,d(),function(){return I.pause()})},onUpdate:Wr,onComplete:V.vars.onComplete}),a};et.sort=function(r){if(qn(r))return lt.sort(r);var e=ct.pageYOffset||0;return et.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ct.innerHeight}),lt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};et.observe=function(r){return new on(r)};et.normalizeScroll=function(r){if(typeof r>"u")return ri;if(r===!0&&ri)return ri.enable();if(r===!1){ri&&ri.kill(),ri=r;return}var e=r instanceof on?r:tM(r);return ri&&ri.target===e.target&&ri.kill(),ao(e.target)&&(ri=e),e};et.core={_getVelocityProp:fu,_inputObserver:T_,_scrollers:st,_proxies:Ji,bridge:{ss:function(){Hi||co("scrollStart"),Hi=Xn()},ref:function(){return Wn}}};d_()&&Ne.registerPlugin(et);var E_="1.3.32";function I_(r,e,t){return Math.max(r,Math.min(e,t))}function nM(r,e,t){return(1-t)*r+t*e}function iM(r,e,t,n){return nM(r,e,1-Math.exp(-t*n))}function A_(r,e){return(r%e+e)%e}var rM=.05,sM=class{constructor(){Ie(this,"isRunning",!1);Ie(this,"value",0);Ie(this,"from",0);Ie(this,"to",0);Ie(this,"currentTime",0);Ie(this,"lerp");Ie(this,"duration");Ie(this,"easing");Ie(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=I_(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=iM(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<rM&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function oM(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var aM=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Ie(this,"wrapper");Ie(this,"content");Ie(this,"width",0);Ie(this,"height",0);Ie(this,"scrollHeight",0);Ie(this,"scrollWidth",0);Ie(this,"debouncedResize");Ie(this,"wrapperResizeObserver");Ie(this,"contentResizeObserver");Ie(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ie(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ie(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=oM(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},L_=class{constructor(){Ie(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},R_=40,lM=.875,cM=new Set(["button","checkbox","image","reset","submit"]);function uM(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&cM.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function hM({key:r,shiftKey:e},t,n,i){if(e&&r!==" ")return;let s=t*lM;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:R_};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:R_,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}var fM=100/6,ws={passive:!1};function C_(r,e){return r===1?fM:r===2?e:1}var dM=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Ie(this,"element");Ie(this,"options");Ie(this,"touchStart",{x:0,y:0});Ie(this,"lastDelta",{x:0,y:0});Ie(this,"window",{width:0,height:0});Ie(this,"emitter",new L_);Ie(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Ie(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Ie(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Ie(this,"onWheel",r=>{let{deltaMode:e}=r,{deltaX:t,deltaY:n}=r,i=C_(e,this.window.width),s=C_(e,this.window.height);t*=i,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:r})});Ie(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ws),this.element.addEventListener("touchstart",this.onTouchStart,ws),this.element.addEventListener("touchmove",this.onTouchMove,ws),this.element.addEventListener("touchend",this.onTouchEnd,ws)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ws),this.element.removeEventListener("touchstart",this.onTouchStart,ws),this.element.removeEventListener("touchmove",this.onTouchMove,ws),this.element.removeEventListener("touchend",this.onTouchEnd,ws)}},P_=r=>Math.min(1,1.001-2**(-10*r)),Ol=new WeakMap,D_=class N_{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:h=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:m,virtualScroll:y,overscroll:T=!0,autoRaf:v=!1,anchors:M=!1,autoToggle:S=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:C=b,stopInertiaOnNavigate:R=!1,respectReducedMotion:D=!0,smoothKeyboard:I=!1}={}){Ie(this,"_isScrolling",!1);Ie(this,"_isStopped",!1);Ie(this,"_isLocked",!1);Ie(this,"_isManuallyLocked",!1);Ie(this,"_preventNextNativeScrollEvent",!1);Ie(this,"_resetVelocityTimeout",null);Ie(this,"_rafId",null);Ie(this,"_isDraggingSelection",!1);Ie(this,"_pressedNode",null);Ie(this,"nestedInstances",new Set);Ie(this,"_nestedSweepFrame",0);Ie(this,"_adopter",null);Ie(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ie(this,"isTouching");Ie(this,"isIos");Ie(this,"time",0);Ie(this,"userData",{});Ie(this,"lastVelocity",0);Ie(this,"velocity",0);Ie(this,"direction",0);Ie(this,"options");Ie(this,"targetScroll");Ie(this,"animatedScroll");Ie(this,"animate",new sM);Ie(this,"emitter",new L_);Ie(this,"dimensions");Ie(this,"virtualScroll");Ie(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ie(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ie(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ie(this,"onClick",e=>{let t=e.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Ie(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ie(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Ie(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ie(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(uM(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let s=n;s;s=s.parentNode??s.host??null)t.push(s)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let i=hM(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?A_(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:e},t)});Ie(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,h=this.options.allowNestedScroll==="smooth";if(c||u&&!h)return;let f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let d=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,_=S=>typeof g=="function"&&g?.(S)||S.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||o&&S.hasAttribute?.("data-lenis-prevent-touch")||a&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),p=d.find(S=>S instanceof HTMLElement&&(_(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:n,deltaY:i})));if(p){h&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(S=>S instanceof HTMLElement&&_(S))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;let m=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,y=!m&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!y){s.cancelable&&s.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let T=i;this.options.gestureOrientation==="both"?T=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(T=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?T:i)>0||this.animatedScroll===this.limit&&(this._adopter?T:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let v=o&&this.options.syncTouch,M=o&&s.type==="touchend";M&&(T=Math.sign(T)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+T,{programmatic:!1,...v?{lerp:M?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ie(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ie(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=E_,window.lenis||(window.lenis={}),window.lenis.version=E_,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=P_:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:h,gestureOrientation:d,orientation:f,touchMultiplier:g,wheelMultiplier:_,autoResize:p,prevent:m,virtualScroll:y,overscroll:T,autoRaf:v,anchors:M,autoToggle:S,allowNestedScroll:x,naiveDimensions:C,stopInertiaOnNavigate:R,respectReducedMotion:D,smoothKeyboard:I},this.dimensions=new aM(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new dM(n,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ol.set(this.rootElement,this)}static get(e){return Ol.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ol.get(this.rootElement)===this&&Ol.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;let s=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:h=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!h)return;let d=e,g=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let _=null;if(typeof d=="string"?(_=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),_||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(_=d),_){if(this.options.wrapper!==window){let M=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?M.left:M.top}let p=_.getBoundingClientRect(),m=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),T=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(T.scrollPaddingLeft):Number.parseFloat(T.scrollPaddingTop);d=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof d=="number"){if(d+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let _=d-this.animatedScroll;_>this.limit/2?d-=this.limit:_<-this.limit/2&&(d+=this.limit)}}else d=I_(0,d,this.limit);if(d===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=P_:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ol.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new N_({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let i=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,c,u,h,f,d,g,_;if(i-(s.time??0)>2e3){s.time=Date.now();let x=window.getComputedStyle(e);if(s.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),u=["auto"].includes(x.overscrollBehaviorX),h=["auto"].includes(x.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,d=e.scrollHeight,g=e.clientWidth,_=e.clientHeight,l=f>g,c=d>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=d,s.clientWidth=g,s.clientHeight=_,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=h}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,d=s.scrollHeight,g=s.clientWidth,_=s.clientHeight,u=s.hasOverscrollBehaviorX,h=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",m,y,T,v,M,S;if(p==="horizontal")m=Math.round(e.scrollLeft),y=f-g,T=t,v=o,M=l,S=u;else if(p==="vertical")m=Math.round(e.scrollTop),y=d-_,T=n,v=a,M=c,S=h;else return!1;return!S&&(m>=y||m<=0)?!0:(T>0?m<y:m>0)&&v&&M}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?A_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var At=(r,e=document)=>e.querySelector(r),mr=(r,e=document)=>[...e.querySelectorAll(r)],gr=matchMedia("(prefers-reduced-motion: reduce)").matches,ip=(r,e)=>Object.assign(document.createElement("span"),{className:r,textContent:e});function uo(r,e){let t=[],n=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),i=[];for(;n.nextNode();)i.push(n.currentNode);e&&r.setAttribute("aria-label",r.textContent);for(let s of i){let o=s.textContent.split(/(\s+)/).filter(Boolean).map(a=>{if(/^\s+$/.test(a))return document.createTextNode(" ");let l=ip("w",""),c=e?[...a].map(u=>ip("c",u)):[ip("c",a)];return e&&l.setAttribute("aria-hidden","true"),l.append(...c),t.push(...c),l});s.replaceWith(...o)}return t}function rp(r,e,{rest:t=100,min:n=88,max:i=138,lift:s=.05}={}){if(gr)return()=>{};let o=uo(r,!0).map(_=>({el:_,w:t,k:0,last:""})),a=0,l=null,c=0,u=0,h=!0,f=(_,p)=>Math.exp(-(_*_)/(p*p)),d=_=>{a=0;let p=o.map(D=>D.el.getBoundingClientRect()),m=p[0].height,y=p[0].left-m,T=p.at(-1).right+m,v=u?(_-u)/1500:1,M=v<1?y+(T-y)*(v*v*(3-2*v)):null;v>=1&&(u=0);let S=0,x=!!u,b=o.map((D,I)=>{let N=p[I].left+p[I].width/2;D.k=Math.max(l===null?0:f(N-l,m)*f(p[I].top+m/2-c,m*1.5),M===null?0:f(N-M,m));let F=t+(i-t)*D.k;return S+=F,F}),C=S-t*o.length,R=o.reduce((D,I)=>D+1-I.k,0)||1;o.forEach((D,I)=>{let N=Math.max(n,b[I]-C*(1-D.k)/R);D.w+=(N-D.w)*.16,Math.abs(N-D.w)>.3&&(x=!0);let F=D.w.toFixed(1);F!==D.last&&(D.last=F,D.el.style.fontVariationSettings=`"wdth" ${F}, "wght" 900`,D.el.style.translate=`0 ${(-Math.max(0,D.w-t)/(i-t)*s).toFixed(3)}em`)}),x&&h&&(a=requestAnimationFrame(d))},g=()=>{!a&&h&&(a=requestAnimationFrame(d))};return new IntersectionObserver(([_])=>{h=_.isIntersecting,g()}).observe(r),e.addEventListener("pointermove",_=>{_.pointerType!=="touch"&&(l=_.clientX,c=_.clientY,g())}),e.addEventListener("pointerleave",()=>{l=null,g()}),()=>{u=performance.now(),g()}}function F_(r){let e=At(".theme-toggle"),t=At("svg",e),n=document.documentElement,i=()=>(n.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark",s=(h,f,d,g)=>Math.hypot(h-d,f-g),o=["4,0","4,8","0,4","8,4","1,1","7,1","1,7","7,7"],a="";for(let h=0;h<9;h++)for(let f=0;f<9;f++){let d=s(f,h,4,4)<=2.3||o.includes(`${f},${h}`),g=s(f,h,4,4)<=4.2&&s(f,h,6.1,2.4)>3.5;(d||g)&&(a+=`<rect x="${f}" y="${h}" width="1.02" height="1.02" class="${d?"s":""} ${g?"m":""}" style="--pd:${(f+h)*22}ms"/>`)}t.innerHTML=a;let l=()=>e.setAttribute("aria-pressed",i()),c=()=>{r(i()?"light":"dark"),l()};l(),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",l);let u=!1;e.addEventListener("click",()=>{if(u)return;if(gr){c();return}u=!0;let h=document.createElement("canvas"),f=h.getContext("2d"),d=h.width=innerWidth,g=h.height=innerHeight,_=Math.ceil(Math.min(64,Math.max(34,d/28)));h.className="wave",h.setAttribute("aria-hidden","true"),document.body.append(h);let p=e.getBoundingClientRect(),m=Math.floor((p.left+p.width/2)/_),y=Math.floor((p.top+p.height/2)/_),T=Math.ceil(d/_),v=Math.ceil(g/_),M=Math.max(m,T-m)+Math.max(y,v-y),S=430,x=170,b=70,C=i()?"#f0ece4":"#171512",R=i()?"#c93515":"#ff6a45",D=performance.now(),I=!1,N=F=>{let V=F-D;f.clearRect(0,0,d,g),!I&&V>S+x&&(I=!0,c(),D=performance.now()-S-x);let Q=V-S-x-b;for(let k=0;k<v;k++)for(let J=0;J<T;J++){let q=(Math.abs(J-m)+Math.abs(k-y))/M*S,P=I?1-Math.min(1,Math.max(0,(Q-q)/x)):Math.min(1,Math.max(0,(V-q)/x));if(P<=0)continue;f.fillStyle=P<1&&!I?R:C;let de=(_+1)*P;f.fillRect((J+.5)*_-de/2,(k+.5)*_-de/2,de,de)}Q<S+x?requestAnimationFrame(N):(h.remove(),u=!1)};requestAnimationFrame(N)})}function O_(r){let e=At(".bar"),t=mr(".topbar nav a:not(.go)"),n=At(".pill",e),i=At(".where"),s=mr("main > section"),o={tools:"Tools",display:"Smart display",widget:"Widget",wall:"70 worlds",promise:"Free",questions:"Questions",get:"Coming soon",worlds:"Worlds",scientific:"Scientific",themes:"Themes"},a=At(".topbar"),l=At(".brand span",e),c=matchMedia("(min-width: 960px)"),u=0,h=(y,T)=>{let v=[...i.children],M=document.createElement("b");M.textContent=y,i.append(M);let S=M.offsetWidth;if(a.style.setProperty("--label",S+"px"),a.style.setProperty("--small",(c.matches?60+l.scrollWidth+24:62)+S+40+46+44+"px"),gr){v.forEach(b=>b.remove());return}v.slice(0,-1).forEach(b=>{tt.killTweensOf(b.querySelectorAll(".c")),b.remove()});let x=v.at(-1);x&&tt.to(x.querySelectorAll(".c"),{yPercent:-120*T,opacity:0,duration:.3,stagger:.012,ease:"power2.in",overwrite:!0,onComplete:()=>x.remove()}),tt.from(uo(M,!0),{yPercent:120*T,opacity:0,duration:.55,stagger:.022,delay:.12,ease:"back.out(1.7)"})},f=0,d=null,g=y=>{n.style.opacity=y?1:0,y&&(n.style.width=y.offsetWidth+"px",n.style.translate=y.offsetLeft+"px 0")},_=null,p=()=>{f=0;let y=innerHeight*.5,T=x=>{let b=document.getElementById(x);return b?b.getBoundingClientRect().top:1e9};e.style.setProperty("--p",Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4));let v=s.find(x=>{let b=x.getBoundingClientRect();return b.top<=y&&b.bottom>y}),M=scrollY<40?"":r?"page":v&&v.id?v.id:s.at(-1).getBoundingClientRect().bottom<=y?"get":T("scientific")<y?"scientific":T("worlds")<y?"worlds":T("themes")<y?"themes":"";a.classList.toggle("small",!!M&&!(c.matches&&a.classList.contains("open")));let S=scrollY<u?-1:1;u=scrollY,M!==d&&(d=M,_=r?t.find(x=>x.ariaCurrent==="page"):t.find(x=>x.hash==="#"+(M==="wall"?"worlds":M)),r||t.forEach(x=>x===_?x.setAttribute("aria-current","true"):x.removeAttribute("aria-current")),M&&h(r||o[M],S),g(_))},m=()=>{f||(f=requestAnimationFrame(p))};addEventListener("scroll",m,{passive:!0}),addEventListener("resize",()=>{d=null,m()}),document.fonts.ready.then(()=>{d=null,m()}),t.forEach(y=>{y.addEventListener("pointerenter",T=>{T.pointerType==="mouse"&&g(y)}),y.addEventListener("focus",()=>g(y))}),At(".topbar nav").addEventListener("pointerleave",()=>g(_)),p()}function U_(r){let e=At(".show",r),t=At(".device",e),n=At(".glass",e),i=At(".far",e),s=At(".no b",e),o=At(".no span",e),a=-1,l=(c,u,h)=>{let f=Object.assign(new Image,{src:u,alt:"",className:h||""});for(c.append(f);c.children.length>2;)c.firstElementChild.remove();return f};if(!gr&&matchMedia("(hover: hover) and (pointer: fine)").matches){let c=tt.quickTo(t,"rotationX",{duration:.7,ease:"power3"}),u=tt.quickTo(t,"rotationY",{duration:.7,ease:"power3"}),h=tt.quickTo(i,"x",{duration:1,ease:"power3"});e.addEventListener("pointermove",f=>{let d=e.getBoundingClientRect(),g=(f.clientX-d.left)/d.width-.5,_=(f.clientY-d.top)/d.height-.5;u(g*26-9),c(-_*16+3),h(g*-40)}),e.addEventListener("pointerleave",()=>{u(-9),c(3),h(0)})}return(c,u)=>{if(u===a)return;let h=u>a?1:-1,f=a<0;a=u;let d=n.lastElementChild,g=l(n,At("img",c).src),_=l(i,`img/worlds/${c.dataset.world}.webp`);s.textContent=String(u+1).padStart(2,"0"),o.textContent="wearing "+c.dataset.wear,!(gr||f)&&(tt.fromTo(g,{yPercent:100*h},{yPercent:0,duration:.6,ease:"expo.out"}),d&&tt.to(d,{yPercent:-28*h,scale:.94,duration:.6,ease:"expo.out"}),tt.fromTo(_,{opacity:0},{opacity:1,duration:.5}),tt.fromTo(t,{rotationZ:3.2*h,y:16*h},{rotationZ:0,y:0,duration:.9,ease:"elastic.out(1, .55)",overwrite:"auto"}))}}function B_(){if(mr(".nothing li b").forEach(i=>{i.innerHTML='<i class="sr">0</i><i class="reel" aria-hidden="true">'+[9,8,7,6,5,4,3,2,1,0].map(s=>`<i>${s}</i>`).join("")+"</i>"}),gr)return;let r=(i,s,o,a)=>{let l=tt.utils.toArray(o);l.forEach(c=>c.classList.add("wait")),et.create({trigger:i,start:s,once:!0,onEnter(){let c=tt.timeline({defaults:{ease:"expo.out",lazy:!1}});a(c),l.forEach(u=>u.classList.remove("wait"))}})},e={y:34,autoAlpha:0,duration:.9},t=(i,s)=>r(i+" h2","top 90%",s?i+" h2, "+s:i+" h2",o=>{o.from(uo(At(i+" h2")),{yPercent:115,rotation:5,transformOrigin:"0% 100%",duration:1.1,stagger:.055}),s&&o.from(s,{...e,stagger:.06},.3)});t(".tools",".tools header p");let n=!matchMedia("(min-width: 768px) and (min-aspect-ratio: 1/1)").matches;mr(".shelf li").forEach((i,s)=>r(n?".shelf":i,n?"top 88%":"top 97%",i,o=>{n?o.from([...i.children],{x:160,autoAlpha:0,duration:1,stagger:.06,clearProps:"all"},Math.min(s,3)*.12):o.from(i,{borderTopColor:"transparent",duration:.5}).from(mr("h3, p",i),{y:46,autoAlpha:0,duration:.8,stagger:.06},0)})),n||r(".shelf","top 80%",".show",i=>{i.fromTo(".show",{clipPath:"inset(0% 0% 0% 100%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:1.1,clearProps:"clipPath"},0).from(".show .far",{autoAlpha:0,scale:1.25,duration:1.4},0).from(".device",{yPercent:70,scale:.8,autoAlpha:0,duration:1.3},.1).from(".no",{yPercent:60,autoAlpha:0,duration:.7},.7)}),t(".explore",".explore > p:first-of-type"),r(".explore h2","bottom 72%",".pocket",i=>{i.from(".pocket",{y:150,rotationX:42,scale:.9,autoAlpha:0,transformPerspective:1400,transformOrigin:"50% 100%",duration:1.3}).from(".lcd",{"--off":1,duration:.5,ease:"steps(5)"},.6).from(".tape li, .lcd .sum, .lcd .answer, .lcd .words",{autoAlpha:0,x:40,duration:.6,stagger:.09},.75).from(".turn > *",{y:40,autoAlpha:0,duration:.7,stagger:.08},.65)}),r(".facts","top 94%",".facts, .more-lines, .explore .tip",i=>{i.from(".facts > div, .more-lines, .explore .tip",{...e,stagger:.08})}),t(".home",".home-words p, .wear button"),r(At(".widget").parentElement,"top 74%",".widget",i=>{i.from(".widget",{y:170,rotation:7,scale:.86,autoAlpha:0,duration:1.2}).from(".w-display > *",{x:50,autoAlpha:0,stagger:.1,duration:.7},.6).from(".w-keys button",{y:50,scale:.5,autoAlpha:0,duration:.7,stagger:.07,ease:"back.out(1.8)",clearProps:"all"},.55)}),r(".held","top 92%",".held",i=>{i.from(".held figure",{scale:0,duration:.6,ease:"back.out(1.7)"},.3).to(".held figure",{scale:.88,duration:.16,yoyo:!0,repeat:1,ease:"power2.inOut"},.85).from(".menu",{scale:.2,autoAlpha:0,transformOrigin:"0% 50%",duration:.6,ease:"back.out(1.5)"},1).from(".menu button",{x:-18,autoAlpha:0,stagger:.05,duration:.4},1.15)}),t(".nothing"),mr(".nothing li").forEach(i=>r(i,"top 92%",i,s=>{s.from(At("span",i),{xPercent:-12,autoAlpha:0,duration:.8}).from(At("b",i),{autoAlpha:0,duration:.3,ease:"none"},0).fromTo(At(".reel",i),{yPercent:0,y:0},{yPercent:-90,y:0,duration:1.1,ease:"power3.inOut"},0)})),r(".total","top 92%",".total",i=>{i.from(".zero",{yPercent:45,autoAlpha:0,duration:1},.2).from(".total",{"--rule":0,duration:1.1,ease:"expo.inOut"},0).from(".total > div p",{...e,stagger:.12},.3)}),t(".ask",".ask-side p, .pad button"),r(".qs","top 86%",".qs",i=>{i.from(".ask details",{y:90,rotationX:-35,autoAlpha:0,transformPerspective:900,transformOrigin:"50% 0%",duration:1,stagger:.075,clearProps:"all"})}),r("main","bottom 70%",".foot-top",i=>{i.from(".foot nav, .foot .again",{...e,stagger:.09})})}function k_(){if(gr)return;let r=t=>{let n=t.getAnimations({subtree:!0});n.every(i=>i.playState==="finished")&&n.forEach(i=>{i.currentTime=0,i.play()})},e=new IntersectionObserver(t=>t.forEach(({target:n,isIntersecting:i})=>{i&&(n.classList.contains("play")?r(n):n.classList.add("play"),n.classList.contains("pic")||e.unobserve(n))}),{threshold:.4});mr("[data-art]").forEach(t=>{e.observe(t),(t.closest("a")||t).addEventListener("pointerenter",()=>t.classList.contains("play")&&r(t))})}function z_(){let r=At(".ask"),e=mr("details",r),t=mr(".pad button",r),n=()=>t.forEach((o,a)=>o.setAttribute("aria-pressed",!!e[a].open)),i=o=>{let a=e[o],l=!a.open;e.forEach(c=>{c.open=c===a&&l})};e.forEach(o=>o.addEventListener("toggle",n)),n(),t.forEach((o,a)=>o.addEventListener("click",()=>i(a)));let s=!1;new IntersectionObserver(([o])=>{s=o.isIntersecting},{rootMargin:"-40% 0px"}).observe(r),addEventListener("keydown",o=>{let a=+o.key-1;!s||!e[a]||o.ctrlKey||o.metaKey||o.altKey||At("dialog[open]")||(i(a),t[a].classList.add("hit"),setTimeout(()=>t[a].classList.remove("hit"),160))})}function H_(r){let e=At(".end"),t=At(".fan",e),n=mr("button",t),i=At(".end-say",e),s=i.textContent;if(n.forEach(l=>l.addEventListener("click",()=>{let c=l.getAttribute("aria-pressed")!=="true";n.forEach(f=>f.setAttribute("aria-pressed",f===l&&c));let[u,h]=r[l.dataset.id];c?(e.style.setProperty("--ground",u),e.style.setProperty("--ink",h)):(e.style.removeProperty("--ground"),e.style.removeProperty("--ink")),i.textContent=c?`${l.dataset.name}. ${l.dataset.line}.`:s,dispatchEvent(new Event("retint"))})),gr)return;e.classList.add("pin");let o=tt.timeline({paused:!0,defaults:{ease:"none",lazy:!1}}).fromTo(".end-word span",{"--w":50,yPercent:60,autoAlpha:0},{"--w":112,yPercent:0,autoAlpha:1,duration:.5,stagger:.1,ease:"power2.out"},0).fromTo(t,{"--f":0,yPercent:75},{yPercent:0,duration:.45,ease:"power2.out"},.08).to(t,{"--f":1,duration:.42,ease:"power2.inOut"},.42).fromTo(i,{autoAlpha:0},{autoAlpha:1,duration:.1},.8).to({},{duration:.1}),a=l=>tt.to(o,{progress:l.progress,duration:.4,ease:"power2.out",overwrite:!0});et.create({trigger:e,start:"top 80%",end:"bottom bottom",onUpdate:a,onRefresh:a})}function V_(){let r=At(".foot"),e=At("main"),t=()=>document.body.classList.toggle("curtain",!gr&&r.offsetHeight<innerHeight*.96);t(),addEventListener("resize",t),At(".again",r).addEventListener("click",i=>{i.preventDefault(),scrollTo({top:0,behavior:gr?"auto":"smooth"})});let n=rp(At(".foot-name"),r,{rest:112,min:100,max:148});new IntersectionObserver(([i])=>{i.isIntersecting&&e.getBoundingClientRect().bottom<innerHeight*.75&&n()},{threshold:0}).observe(At(".foot-name"))}var Nx=0,Wp=1,Fx=2;var mc=1,Ox=2,Va=3,Qi=0,ui=1,$n=2,To=0,Ga=1,Xp=2,qp=3,Qp=4,Ux=5;var Eo=100,Bx=101,kx=102,zx=103,Hx=104,Vx=200,Gx=201,Wx=202,Xx=203,Yp=204,Kp=205,qx=206,Qx=207,Yx=208,Kx=209,$x=210,Zx=211,Jx=212,jx=213,ey=214,uh=0,hh=1,fh=2,va=3,dh=4,ph=5,mh=6,gh=7,$p=0,ty=1,ny=2,Ar=0,Zp=1,Jp=2,jp=3,em=4,tm=5,nm=6,gc=7,Ip="attached",iy="detached",im=300,ss=301,Ns=302,_c=303,xc=304,vr=1e3,Gi=1001,Sa=1002,Ht=1003,Wa=1004;var yc=1005;var bn=1006,Fh=1007;var Rr=1008;var Si=1009,rm=1010,sm=1011,Xa=1012,Oh=1013,or=1014,hi=1015,ar=1016,Uh=1017,Bh=1018,Ao=1020,om=35902,am=35899,lm=1021,cm=1022,Yi=1023,Sr=1026,Cr=1027,kh=1028,zh=1029,Fs=1030,Hh=1031;var Vh=1033,vc=33776,Sc=33777,Mc=33778,bc=33779,Gh=35840,Wh=35841,Xh=35842,qh=35843,Qh=36196,Yh=37492,Kh=37496,$h=37488,Zh=37489,wc=37490,Jh=37491,jh=37808,ef=37809,tf=37810,nf=37811,rf=37812,sf=37813,of=37814,af=37815,lf=37816,cf=37817,uf=37818,hf=37819,ff=37820,df=37821,pf=36492,mf=36494,gf=36495,_f=36283,xf=36284,Tc=36285,yf=36286;var _o=2300,xo=2301,lh=2302,Lp=2303,Dp=2400,Np=2401,Fp=2402,ry=2500;var um=0,Ec=1,qa=2,sy=3200;var vf=0,oy=1,os="",qt="srgb",li="srgb-linear",Kl="linear",Rt="srgb";var ch=7680;var ay=519,ly=512,cy=513,uy=514,hm=515,hy=516,fy=517,fm=518,dm=519,pm=35044;var mm="300 es",Wi=2e3,Ma=2001;function pM(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var mM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mM.Float16Array=Float16Array);function gM(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ba(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dy(){let r=ba("canvas");return r.style.display="block",r}var G_={},wa=null;function $l(...r){let e="THREE."+r.shift();wa?wa("log",e,...r):console.log(e,...r)}function py(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ke(...r){r=py(r);let e="THREE."+r.shift();if(wa)wa("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){r=py(r);let e="THREE."+r.shift();if(wa)wa("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Xi(...r){let e=r.join(" ");e in G_||(G_[e]=!0,ke(...r))}function my(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var gy={[uh]:uh,[fh]:mh,[dh]:dh,[va]:ph,[hh]:hh,[mh]:fh,[gh]:gh,[ph]:va},Mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],W_=1234567,Ql=Math.PI/180,yo=180/Math.PI;function Pr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[r&255]+Qn[r>>8&255]+Qn[r>>16&255]+Qn[r>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function dt(r,e,t){return Math.max(e,Math.min(t,r))}function gm(r,e){return(r%e+e)%e}function _M(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function xM(r,e,t){return r!==e?(t-r)/(e-r):0}function Yl(r,e,t){return(1-t)*r+t*e}function yM(r,e,t,n){return Yl(r,e,1-Math.exp(-t*n))}function vM(r,e=1){return e-Math.abs(gm(r,e*2)-e)}function SM(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function MM(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function bM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function wM(r,e){return r+Math.random()*(e-r)}function TM(r){return r*(.5-Math.random())}function EM(r){r!==void 0&&(W_=r);let e=W_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function AM(r){return r*Ql}function RM(r){return r*yo}function CM(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function PM(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Ac(r){return Math.pow(2,Math.floor(Math.log2(r)))}function IM(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*u,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _m(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Sf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function xm(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Sf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Qa={DEG2RAD:Ql,RAD2DEG:yo,generateUUID:Pr,clamp:dt,euclideanModulo:gm,mapLinear:_M,inverseLerp:xM,lerp:Yl,damp:yM,pingpong:vM,smoothstep:SM,smootherstep:MM,randInt:bM,randFloat:wM,randFloatSpread:TM,seededRandom:EM,degToRad:AM,radToDeg:RM,isPowerOfTwo:CM,ceilPowerOfTwo:PM,floorPowerOfTwo:Ac,setQuaternionFromProperEuler:IM,normalize:xm,denormalize:_m},bm=class bm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bm.prototype.isVector2=!0;var Ze=bm,Di=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(h!==_||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*_;p<0&&(f=-f,d=-d,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,a=Math.sin(a*y)/T,l=l*m+f*a,c=c*m+d*a,u=u*m+g*a,h=h*m+_*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+g*a,h=h*m+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wm=class wm{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(X_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(X_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sp.copy(this).projectOnVector(e),this.sub(sp)}reflect(e){return this.sub(sp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wm.prototype.isVector3=!0;var W=wm,sp=new W,X_=new Di,Tm=class Tm{constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],T=i[4],v=i[7],M=i[2],S=i[5],x=i[8];return s[0]=o*_+a*y+l*M,s[3]=o*p+a*T+l*S,s[6]=o*m+a*v+l*x,s[1]=c*_+u*y+h*M,s[4]=c*p+u*T+h*S,s[7]=c*m+u*v+h*x,s[2]=f*_+d*y+g*M,s[5]=f*p+d*T+g*S,s[8]=f*m+d*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(op.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(op.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(op.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tm.prototype.isMatrix3=!0;var je=Tm,op=new je,q_=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q_=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LM(){let r={enabled:!0,workingColorSpace:li,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(i.r=Zr(i.r),i.g=Zr(i.g),i.b=Zr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(i.r=ya(i.r),i.g=ya(i.g),i.b=ya(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===os?Kl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[li]:{primaries:e,whitePoint:n,transfer:Kl,toXYZ:q_,fromXYZ:Q_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:q_,fromXYZ:Q_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),r}var ut=LM();function Zr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ya(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var sa,_h=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sa===void 0&&(sa=ba("canvas")),sa.width=e.width,sa.height=e.height;let i=sa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zr(t[n]/255)*255):t[n]=Zr(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},DM=0,Ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ap(i[o].image)):s.push(ap(i[o]))}else s=ap(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ap(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_h.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var NM=0,lp=new W,wn=class r extends Mr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Gi,i=Gi,s=bn,o=Rr,a=Yi,l=Si,c=r.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=Pr(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lp).x}get height(){return this.source.getSize(lp).y}get depth(){return this.source.getSize(lp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=im;wn.DEFAULT_ANISOTROPY=1;var Em=class Em{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(d+1)/2,M=(m+1)/2,S=(u+f)/4,x=(h+_)/4,b=(g+p)/4;return T>v&&T>M?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=S/n,s=x/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=b/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=x/s,i=b/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;var vt=Em,xh=class extends Mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new wn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ta(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends xh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zl=class extends wn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yh=class extends wn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nh=class Nh{constructor(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p)}set(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/oa.setFromMatrixColumn(e,0).length(),s=1/oa.setFromMatrixColumn(e,1).length(),o=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(FM,e,OM)}lookAt(e,t,n){let i=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Ts.crossVectors(n,Ii),Ts.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Ts.crossVectors(n,Ii)),Ts.normalize(),Lu.crossVectors(Ii,Ts),i[0]=Ts.x,i[4]=Lu.x,i[8]=Ii.x,i[1]=Ts.y,i[5]=Lu.y,i[9]=Ii.y,i[2]=Ts.z,i[6]=Lu.z,i[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],T=n[7],v=n[11],M=n[15],S=i[0],x=i[4],b=i[8],C=i[12],R=i[1],D=i[5],I=i[9],N=i[13],F=i[2],V=i[6],Q=i[10],k=i[14],J=i[3],q=i[7],P=i[11],de=i[15];return s[0]=o*S+a*R+l*F+c*J,s[4]=o*x+a*D+l*V+c*q,s[8]=o*b+a*I+l*Q+c*P,s[12]=o*C+a*N+l*k+c*de,s[1]=u*S+h*R+f*F+d*J,s[5]=u*x+h*D+f*V+d*q,s[9]=u*b+h*I+f*Q+d*P,s[13]=u*C+h*N+f*k+d*de,s[2]=g*S+_*R+p*F+m*J,s[6]=g*x+_*D+p*V+m*q,s[10]=g*b+_*I+p*Q+m*P,s[14]=g*C+_*N+p*k+m*de,s[3]=y*S+T*R+v*F+M*J,s[7]=y*x+T*D+v*V+M*q,s[11]=y*b+T*I+v*Q+M*P,s[15]=y*C+T*N+v*k+M*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15],y=l*d-c*f,T=a*d-c*h,v=a*f-l*h,M=o*d-c*u,S=o*f-l*u,x=o*h-a*u;return t*(_*y-p*T+m*v)-n*(g*y-p*M+m*S)+i*(g*T-_*M+m*x)-s*(g*v-_*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=t*a-n*o,T=t*l-i*o,v=t*c-s*o,M=n*l-i*a,S=n*c-s*a,x=i*c-s*l,b=u*_-h*g,C=u*p-f*g,R=u*m-d*g,D=h*p-f*_,I=h*m-d*_,N=f*m-d*p,F=y*N-T*I+v*D+M*R-S*C+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(a*N-l*I+c*D)*V,e[1]=(i*I-n*N-s*D)*V,e[2]=(_*x-p*S+m*M)*V,e[3]=(f*S-h*x-d*M)*V,e[4]=(l*R-o*N-c*C)*V,e[5]=(t*N-i*R+s*C)*V,e[6]=(p*v-g*x-m*T)*V,e[7]=(u*x-f*v+d*T)*V,e[8]=(o*I-a*R+c*b)*V,e[9]=(n*R-t*I-s*b)*V,e[10]=(g*S-_*v+m*y)*V,e[11]=(h*v-u*S-d*y)*V,e[12]=(a*C-o*D-l*b)*V,e[13]=(t*D-n*C+i*b)*V,e[14]=(_*T-g*M-p*y)*V,e[15]=(u*M-h*T+f*y)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,_=o*u,p=o*h,m=a*h,y=l*c,T=l*u,v=l*h,M=n.x,S=n.y,x=n.z;return i[0]=(1-(_+m))*M,i[1]=(d+v)*M,i[2]=(g-T)*M,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+m))*S,i[6]=(p+y)*S,i[7]=0,i[8]=(g+T)*x,i[9]=(p-y)*x,i[10]=(1-(f+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=oa.set(i[0],i[1],i[2]).length(),a=oa.set(i[4],i[5],i[6]).length(),l=oa.set(i[8],i[9],i[10]).length();s<0&&(o=-o),ji.copy(this);let c=1/o,u=1/a,h=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=u,ji.elements[5]*=u,ji.elements[6]*=u,ji.elements[8]*=h,ji.elements[9]*=h,ji.elements[10]*=h,t.setFromRotationMatrix(ji),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=Wi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Wi)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ma)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Wi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Wi)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ma)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Nh.prototype.isMatrix4=!0;var Je=Nh,oa=new W,ji=new Je,FM=new W(0,0,0),OM=new W(1,1,1),Ts=new W,Lu=new W,Ii=new W,Y_=new Je,K_=new Di,rr=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Y_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return K_.setFromEuler(this),this.setFromQuaternion(K_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},UM=0,$_=new W,aa=new Di,Xr=new Je,Du=new W,Ul=new W,BM=new W,kM=new Di,Z_=new W(1,0,0),J_=new W(0,1,0),j_=new W(0,0,1),ex={type:"added"},zM={type:"removed"},la={type:"childadded",child:null},cp={type:"childremoved",child:null},up=!0,hp=!0,Zt=class r extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new W,t=new rr,n=new Di,i=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new je}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=up,this.matrixWorldAutoUpdate=hp,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Z_,e)}rotateY(e){return this.rotateOnAxis(J_,e)}rotateZ(e){return this.rotateOnAxis(j_,e)}translateOnAxis(e,t){return $_.copy(e).applyQuaternion(this.quaternion),this.position.add($_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Z_,e)}translateY(e){return this.translateOnAxis(J_,e)}translateZ(e){return this.translateOnAxis(j_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Du.copy(e):Du.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xr.lookAt(Ul,Du,this.up):Xr.lookAt(Du,Ul,this.up),this.quaternion.setFromRotationMatrix(Xr),i&&(Xr.extractRotation(i.matrixWorld),aa.setFromRotationMatrix(Xr),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ex),la.child=e,this.dispatchEvent(la),la.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zM),cp.child=e,this.dispatchEvent(cp),cp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ex),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,e,BM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,kM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),up}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),up=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hp=e}};Zt.DEFAULT_UP=new W(0,1,0);var Nn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},HM={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(HM)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_y={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},ho={h:0,s:0,l:0};function fp(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=gm(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=fp(o,s,e+1/3),this.g=fp(o,s,e),this.b=fp(o,s,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=_y[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return ut.workingToColorSpace(Yn.copy(this),e),Math.round(dt(Yn.r*255,0,255))*65536+Math.round(dt(Yn.g*255,0,255))*256+Math.round(dt(Yn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,i=Yn.g,s=Yn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=qt){ut.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,i=Yn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(ho),er.s===0&&(er.h=ho.h),ho.s===0&&(ho.h=er.h);let n=Yl(er.h,ho.h,t),i=Yl(er.s,ho.s,t),s=Yl(er.l,ho.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Be;Be.NAMES=_y;var Ra=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=new W,qr=new W,dp=new W,Qr=new W,ca=new W,ua=new W,tx=new W,pp=new W,mp=new W,gp=new W,_p=new vt,xp=new vt,yp=new vt,Jl=class r{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),tr.subVectors(e,t),i.cross(tr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){tr.subVectors(i,t),qr.subVectors(n,t),dp.subVectors(e,t);let o=tr.dot(tr),a=tr.dot(qr),l=tr.dot(dp),c=qr.dot(qr),u=qr.dot(dp),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qr)===null?!1:Qr.x>=0&&Qr.y>=0&&Qr.x+Qr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Qr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qr.x),l.addScaledVector(o,Qr.y),l.addScaledVector(a,Qr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return _p.setScalar(0),xp.setScalar(0),yp.setScalar(0),_p.fromBufferAttribute(e,t),xp.fromBufferAttribute(e,n),yp.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_p,s.x),o.addScaledVector(xp,s.y),o.addScaledVector(yp,s.z),o}static isFrontFacing(e,t,n,i){return tr.subVectors(n,t),qr.subVectors(e,t),tr.cross(qr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),qr.subVectors(this.a,this.b),tr.cross(qr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ca.subVectors(i,n),ua.subVectors(s,n),pp.subVectors(e,n);let l=ca.dot(pp),c=ua.dot(pp);if(l<=0&&c<=0)return t.copy(n);mp.subVectors(e,i);let u=ca.dot(mp),h=ua.dot(mp);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ca,o);gp.subVectors(e,s);let d=ca.dot(gp),g=ua.dot(gp);if(g>=0&&d<=g)return t.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ua,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return tx.subVectors(s,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(tx,a);let m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(ca,o).addScaledVector(ua,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,nr):nr.fromBufferAttribute(s,o),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nu.copy(n.boundingBox)),Nu.applyMatrix4(e.matrixWorld),this.union(Nu)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Bl),Fu.subVectors(this.max,Bl),ha.subVectors(e.a,Bl),fa.subVectors(e.b,Bl),da.subVectors(e.c,Bl),!vp(VM,ha,fa,da,Fu)))return!1;Es.subVectors(fa,ha),As.subVectors(da,fa),fo.subVectors(ha,da);let t=[0,-Es.z,Es.y,0,-As.z,As.y,0,-fo.z,fo.y,Es.z,0,-Es.x,As.z,0,-As.x,fo.z,0,-fo.x,-Es.y,Es.x,0,-As.y,As.x,0,-fo.y,fo.x,0];return vp(t,ha,fa,da,Fu)?(Ou.crossVectors(Es,As),t=[Ou.x,Ou.y,Ou.z],vp(t,ha,fa,da,Fu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yr=[new W,new W,new W,new W,new W,new W,new W,new W],nr=new W,Nu=new Ni,ha=new W,fa=new W,da=new W,Es=new W,As=new W,fo=new W,Bl=new W,Fu=new W,Ou=new W,po=new W,VM=[1,0,0,0,1,0,0,0,1];function vp(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){po.fromArray(r,s);let a=i.x*Math.abs(po.x)+i.y*Math.abs(po.y)+i.z*Math.abs(po.z),l=e.dot(po),c=t.dot(po),u=n.dot(po);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dn=new W,Uu=new Ze,GM=0,Fn=class extends Mr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pm,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Sf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uu.fromBufferAttribute(this,t),Uu.applyMatrix3(e),this.setXY(t,Uu.x,Uu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_m(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.array)}};var Ca=class extends Fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pa=class extends Fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},WM=new Ni,kl=new W,Sp=new W,Kn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):WM.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kl.subVectors(e,this.center);let t=kl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(kl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kl.copy(e.center).add(Sp)),this.expandByPoint(kl.copy(e.center).sub(Sp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},XM=0,Vi=new Je,Mp=new Zt,pa=new W,Li=new Ni,zl=new Ni,_r=new W,Bu=new W,ku=new W,pn=class r extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pM(e)?Pa:Ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,n){return Vi.makeTranslation(e,t,n),this.applyMatrix4(Vi),this}scale(e,t,n){return Vi.makeScale(e,t,n),this.applyMatrix4(Vi),this}lookAt(e){return Mp.lookAt(e),Mp.updateMatrix(),this.applyMatrix4(Mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Li.setFromBufferAttribute(s),this.morphTargetsRelative?(Bu.addVectors(this.boundingBox.min,Li.min),ku.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Bu),this.boundingBox.expandByPoint(ku)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Li.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];zl.setFromBufferAttribute(a),this.morphTargetsRelative?(Bu.addVectors(Li.min,zl.min),ku.addVectors(Li.max,zl.max),Li.expandByPoint(Bu),Li.expandByPoint(ku)):(Li.expandByPoint(zl.min),Li.expandByPoint(zl.max))}Li.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)_r.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_r));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_r.fromBufferAttribute(a,c),l&&(pa.fromBufferAttribute(e,c),_r.add(pa)),i=Math.max(i,n.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new W,l[C]=new W;let u=new W,h=new W,f=new W,d=new Ze,g=new Ze,_=new Ze,p=new W,m=new W;function y(C,R,D){c[C]=c[R]=c[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),d.fromBufferAttribute(s,C),g.fromBufferAttribute(s,R),_.fromBufferAttribute(s,D),h.sub(u),f.sub(u),g.sub(d),_.sub(d);let I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(I),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(I),a[C].add(p),a[R].add(p),a[D].add(p),l[C].add(m),l[R].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,R=T.length;C<R;++C){let D=T[C],I=D.start,N=D.count;for(let F=I,V=Math.min(e.count,I+N);F<V;F+=3)y(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new W,M=new W,S=new W,x=new W;function b(C){S.fromBufferAttribute(i,C),x.copy(S);let R=a[C];v.copy(R),v.sub(S.multiplyScalar(S.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),M.crossVectors(x,R);let I=M.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,R=n.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Fn(f,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ia=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pm,this.updateRanges=[],this.version=0,this.uuid=Pr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nx(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Pr()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var ai=new W,La=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Sf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){$l("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$l("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_m(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.data.array)}},bp=new W,qM=new W,QM=new je,ir=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=bp.subVectors(n,t).cross(qM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(bp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||QM.getNormalMatrix(e),i=this.coplanarPoint(bp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},YM=0,xi=class extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Ga,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yp,this.blendDst=Kp,this.blendEquation=Eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ay,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ch,this.stencilZFail=ch,this.stencilZPass=ch,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ir().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Kr=new W,wp=new W,zu=new W,Hu=new W,Ps=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kr.copy(this.origin).addScaledVector(this.direction,t),Kr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wp.copy(e).add(t).multiplyScalar(.5),zu.copy(t).sub(e).normalize(),Hu.copy(this.origin).sub(wp);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zu),a=Hu.dot(this.direction),l=-Hu.dot(zu),c=Hu.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(wp).addScaledVector(zu,f),d}intersectSphere(e,t){if(e.radius<0)return null;Kr.subVectors(e.center,this.origin);let n=Kr.dot(this.direction),i=Kr.dot(Kr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kr)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=n.x-o.x,y=n.y-o.y,T=n.z-o.z,v=Math.abs(l),M=Math.abs(c),S=Math.abs(u),x,b,C,R,D,I,N,F,V,Q,k,J;if(v>=M&&v>=S?(C=l,I=h,V=g,J=m,l>=0?(x=c,b=u,R=f,D=d,N=_,F=p,Q=y,k=T):(x=u,b=c,R=d,D=f,N=p,F=_,Q=T,k=y)):M>=S?(C=c,I=f,V=_,J=y,c>=0?(x=u,b=l,R=d,D=h,N=p,F=g,Q=T,k=m):(x=l,b=u,R=h,D=d,N=g,F=p,Q=m,k=T)):(C=u,I=d,V=p,J=T,u>=0?(x=l,b=c,R=h,D=f,N=g,F=_,Q=m,k=y):(x=c,b=l,R=f,D=h,N=_,F=g,Q=y,k=m)),C===0)return null;let q=x/C,P=b/C,de=1/C,ve=R-q*I,Ge=D-P*I,$=N-q*V,_e=F-P*V,we=Q-q*J,Me=k-P*J,Y=we*_e-Me*$,ce=ve*Me-Ge*we,Xe=$*Ge-_e*ve;if(i){if(Y<0||ce<0||Xe<0)return null}else if((Y<0||ce<0||Xe<0)&&(Y>0||ce>0||Xe>0))return null;let be=Y+ce+Xe;if(be===0)return null;let ze=de*(Y*I+ce*V+Xe*J);return(be>0?ze<0:ze>0)?null:this.at(ze/be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=$p,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ix=new Je,mo=new Ps,Vu=new Kn,rx=new W,Gu=new W,Wu=new W,Xu=new W,sx=new W,ox=new W,ax=new W,qu=new Ze,Qu=new Ze,Yu=new Ze,Tp=new vt,Ku=new vt,lx=new W,$u=new W,ln=class extends Zt{constructor(e=new pn,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ku.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Tp.fromBufferAttribute(o[c],t),a?Ku.addScaledVector(Tp,h):Ku.addScaledVector(Tp.sub(n),h))}n.add(Ku)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vu.copy(n.boundingSphere),Vu.applyMatrix4(s),mo.copy(e.ray).recast(e.near),!(Vu.containsPoint(mo.origin)===!1&&(mo.intersectSphere(Vu,rx)===null||mo.origin.distanceToSquared(rx)>(e.far-e.near)**2))&&(ix.copy(s).invert(),mo.copy(e.ray).applyMatrix4(ix),!(n.boundingBox!==null&&mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mo)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),T=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,M=T;v<M;v+=3){let S=a.getX(v),x=a.getX(v+1),b=a.getX(v+2);i=Zu(this,m,e,n,c,u,h,S,x,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),T=a.getX(p+1),v=a.getX(p+2);i=Zu(this,o,e,n,c,u,h,y,T,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,M=T;v<M;v+=3){let S=v,x=v+1,b=v+2;i=Zu(this,m,e,n,c,u,h,S,x,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,T=p+1,v=p+2;i=Zu(this,o,e,n,c,u,h,y,T,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function KM(r,e,t,n,i,s,o,a){let l;if(e.side===ui?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Qi,a),l===null)return null;$u.copy(a),$u.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo($u);return c<t.near||c>t.far?null:{distance:c,point:$u.clone(),object:r}}function Zu(r,e,t,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Gu),r.getVertexAttribute("position",l,Wu),r.getVertexAttribute("position",c,Xu);let u=KM(r,e,t,n,Gu,Wu,Xu,lx);if(u){let h=new W;Jl.getBarycoord(lx,Gu,Wu,Xu,h),i&&(r.getVertexAttribute("uv",a,qu),r.getVertexAttribute("uv",l,Qu),r.getVertexAttribute("uv",c,Yu),u.uv=new Ze().addScaledVector(qu,h.x).addScaledVector(Qu,h.y).addScaledVector(Yu,h.z)),s&&(r.getVertexAttribute("uv1",a,qu),r.getVertexAttribute("uv1",l,Qu),r.getVertexAttribute("uv1",c,Yu),u.uv1=new Ze().addScaledVector(qu,h.x).addScaledVector(Qu,h.y).addScaledVector(Yu,h.z)),o&&(r.getVertexAttribute("normal",a,sx),r.getVertexAttribute("normal",l,ox),r.getVertexAttribute("normal",c,ax),u.normal=new W().addScaledVector(sx,h.x).addScaledVector(ox,h.y).addScaledVector(ax,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};Jl.getNormal(Gu,Wu,Xu,f.normal),u.face=f,u.barycoord=h}return u}var Hl=new vt,cx=new vt,ux=new vt,hx=new vt,Vl=new vt,Ju=new W,Ep=new Kn,fx=new Je,Ap=new Ps,jl=class extends ln{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ip,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ju),this.boundingBox.expandByPoint(Ju)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ju),this.boundingSphere.expandByPoint(Ju)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ep.copy(this.boundingSphere),Ep.applyMatrix4(i),e.ray.intersectsSphere(Ep)!==!1&&(fx.copy(i).invert(),Ap.copy(e.ray).applyMatrix4(fx),!(this.boundingBox!==null&&Ap.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ap)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Vl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Vl),n.x=Vl.x,n.y=Vl.y,n.z=Vl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ip?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===iy?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cx.fromBufferAttribute(i.attributes.skinIndex,e),ux.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Hl.copy(t),t.set(0,0,0,0)):(Hl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hl.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=ux.getComponent(s);if(o!==0){let a=cx.getComponent(s);hx.copy(Hl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(hx,o)}}return t.isVector4&&(t.w=Hl.w),t.applyMatrix4(this.bindMatrixInverse)}},Da=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends wn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Ht,u=Ht,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dx=new Je,$M=new Je,ec=class r{constructor(e=[],t=[]){this.uuid=Pr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:$M;dx.multiplyMatrices(a,t[s]),dx.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Na(t,e,e,Yi,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(ke("Skeleton: No bone found with UUID:",s),o=new Da),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},qi=class extends Fn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new Je,px=new Je,ju=[],mx=new Ni,ZM=new Je,Gl=new ln,Wl=new Kn,Is=class extends ln{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ZM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),mx.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(mx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),Wl.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Wl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Gl.geometry=this.geometry,Gl.material=this.material,Gl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(n),e.ray.intersectsSphere(Wl)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ma),px.multiplyMatrices(n,ma),Gl.matrixWorld=px,Gl.raycast(e,ju);for(let o=0,a=ju.length;o<a;o++){let l=ju[o];l.instanceId=s,l.object=this,t.push(l)}ju.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(i*this.count),i,this.count,kh,hi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},go=new Kn,JM=new Ze(.5,.5),eh=new W,Ls=class{constructor(e=new ir,t=new ir,n=new ir,i=new ir,s=new ir,o=new ir){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],_=s[9],p=s[10],m=s[11],y=s[12],T=s[13],v=s[14],M=s[15];if(i[0].setComponents(c-o,d-u,m-g,M-y).normalize(),i[1].setComponents(c+o,d+u,m+g,M+y).normalize(),i[2].setComponents(c+a,d+h,m+_,M+T).normalize(),i[3].setComponents(c-a,d-h,m-_,M-T).normalize(),n)i[4].setComponents(l,f,p,v).normalize(),i[5].setComponents(c-l,d-f,m-p,M-v).normalize();else if(i[4].setComponents(c-l,d-f,m-p,M-v).normalize(),t===Wi)i[5].setComponents(c+l,d+f,m+p,M+v).normalize();else if(t===Ma)i[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),go.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),go.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(go)}intersectsSprite(e){go.center.set(0,0,0);let t=JM.distanceTo(e.center);return go.radius=.7071067811865476+t,go.applyMatrix4(e.matrixWorld),this.intersectsSphere(go)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(eh.x=i.normal.x>0?e.max.x:e.min.x,eh.y=i.normal.y>0?e.max.y:e.min.y,eh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(eh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gx=new Je,vh=class r{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];gx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ls),n[i].setFromProjectionMatrix(gx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ls),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Fa=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sh=new W,Mh=new W,_x=new Je,Xl=new Ps,th=new Kn,Rp=new W,xx=new W,vo=class extends Zt{constructor(e=new pn,t=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Sh.fromBufferAttribute(t,i-1),Mh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sh.distanceTo(Mh);e.setAttribute("lineDistance",new wt(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(i),th.radius+=s,e.ray.intersectsSphere(th)===!1)return;_x.copy(i).invert(),Xl.copy(e.ray).applyMatrix4(_x);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){let m=u.getX(_),y=u.getX(_+1),T=nh(this,e,Xl,l,m,y,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(g-1),p=u.getX(d),m=nh(this,e,Xl,l,_,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){let m=nh(this,e,Xl,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=nh(this,e,Xl,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function nh(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Sh.fromBufferAttribute(a,i),Mh.fromBufferAttribute(a,s),t.distanceSqToSegment(Sh,Mh,Rp,xx)>n)return;Rp.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Rp);if(!(c<e.near||c>e.far))return{distance:c,point:xx.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var yx=new W,vx=new W,tc=class extends vo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)yx.fromBufferAttribute(t,i),vx.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yx.distanceTo(vx);e.setAttribute("lineDistance",new wt(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nc=class extends vo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oa=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sx=new Je,Op=new Ps,ih=new Kn,rh=new W,ic=class extends Zt{constructor(e=new pn,t=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ih.copy(n.boundingSphere),ih.applyMatrix4(i),ih.radius+=s,e.ray.intersectsSphere(ih)===!1)return;Sx.copy(i).invert(),Op.copy(e.ray).applyMatrix4(Sx);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let p=c.getX(g);rh.fromBufferAttribute(h,p),Mx(rh,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)rh.fromBufferAttribute(h,g),Mx(rh,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mx(r,e,t,n,i,s,o){let a=Op.distanceSqToPoint(r);if(a<t){let l=new W;Op.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var rc=class extends wn{constructor(e=[],t=ss,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends wn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jr=class extends wn{constructor(e,t,n=or,i,s,o,a=Ht,l=Ht,c,u=Sr,h=1){if(u!==Sr&&u!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sc=class extends Jr{constructor(e,t=or,n=ss,i,s,o=Ht,a=Ht,l,c=Sr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oc=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jr=class r extends pn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function g(_,p,m,y,T,v,M,S,x,b,C){let R=v/x,D=M/b,I=v/2,N=M/2,F=S/2,V=x+1,Q=b+1,k=0,J=0,q=new W;for(let P=0;P<Q;P++){let de=P*D-N;for(let ve=0;ve<V;ve++){let Ge=ve*R-I;q[_]=Ge*y,q[p]=de*T,q[m]=F,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[m]=S>0?1:-1,u.push(q.x,q.y,q.z),h.push(ve/x),h.push(1-P/b),k+=1}}for(let P=0;P<b;P++)for(let de=0;de<x;de++){let ve=f+de+V*P,Ge=f+de+V*(P+1),$=f+(de+1)+V*(P+1),_e=f+(de+1)+V*P;l.push(ve,Ge,_e),l.push(Ge,$,_e),J+=6}a.addGroup(d,J,C),d+=J,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ua=class r extends pn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function y(){let v=new W,M=new W,S=0,x=(t-e)/n;for(let b=0;b<=s;b++){let C=[],R=b/s,D=R*(t-e)+e;for(let I=0;I<=i;I++){let N=I/i,F=N*l+a,V=Math.sin(F),Q=Math.cos(F);M.x=D*V,M.y=-R*n+p,M.z=D*Q,h.push(M.x,M.y,M.z),v.set(V,x,Q).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-R),C.push(g++)}_.push(C)}for(let b=0;b<i;b++)for(let C=0;C<s;C++){let R=_[C][b],D=_[C+1][b],I=_[C+1][b+1],N=_[C][b+1];(e>0||C!==0)&&(u.push(R,D,N),S+=3),(t>0||C!==s-1)&&(u.push(D,I,N),S+=3)}c.addGroup(m,S,0),m+=S}function T(v){let M=g,S=new Ze,x=new W,b=0,C=v===!0?e:t,R=v===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let I=0;I<=i;I++){let F=I/i*l+a,V=Math.cos(F),Q=Math.sin(F);x.x=C*Q,x.y=p*R,x.z=C*V,h.push(x.x,x.y,x.z),f.push(0,R,0),S.x=V*.5+.5,S.y=Q*.5*R+.5,d.push(S.x,S.y),g++}for(let I=0;I<i;I++){let N=M+I,F=D+I;v===!0?u.push(F,F+1,N):u.push(F+1,F,N),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sr=class r extends pn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let T=0;T<c;T++){let v=T*h-s;g.push(v,-y,0),_.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let T=y+c*m,v=y+c*(m+1),M=y+1+c*(m+1),S=y+1+c*m;d.push(T,v,S),d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ac=class r extends pn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new W,f=new W,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],T=m/n,v=o+T*a,M=e*Math.cos(v),S=Math.sqrt(e*e-M*M),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=i+C*s;h.x=-S*Math.cos(R),h.y=M,h.z=S*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(C+x,1-T),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let T=u[m][y+1],v=u[m][y],M=u[m+1][y],S=u[m+1][y+1];(m!==0||o>0)&&d.push(T,v,S),(m!==n-1||l<Math.PI)&&d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ro(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(bx(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(bx(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zn(r){let e={};for(let t=0;t<r.length;t++){let n=Ro(r[t]);for(let i in n)e[i]=n[i]}return e}function bx(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function jM(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function ym(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var xy={clone:Ro,merge:Zn},eb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wr=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eb,this.fragmentShader=tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=jM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bh=class extends wr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},So=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends So{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wh=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Th=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ql(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function nb(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wx(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function ib(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Tr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eh=class extends Tr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dp,endingEnd:Dp}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Np:s=e,a=2*t-n;break;case Fp:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Np:o=e,l=2*n-t;break;case Fp:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-d)*p+(1.5+d)*_+.5*g,v=d*p-d*_;for(let M=0;M!==a;++M)s[M]=m*o[u+M]+y*o[c+M]+T*o[l+M]+v*o[h+M];return s}},Ah=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Rh=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ch=class extends Tr{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(i-t),_=1-g;for(let p=0;p!==a;++p)s[p]=o[c+p]*_+o[l+p]*g;return s}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],m=d*f+g*2,y=h[m],T=h[m+1],v=e*f+g*2,M=u[v],S=u[v+1],x=sb(n,t,y,M,i);s[g]=yy(x,_,T,S,p)}return s}};function yy(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function rb(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function sb(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=yy(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=rb(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var vi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ql(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ch(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case lh:t=this.InterpolantFactoryMethodSmooth;break;case Lp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return lh;case this.InterpolantFactoryMethodBezier:return Lp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ql(this.settings)&&(Tx(this.settings.inTangents,e),Tx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ql(this.settings)&&(Ex(this.settings.inTangents,e),Ex(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&gM(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ql(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Tx(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Ex(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=xo;var es=class extends vi{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=_o;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}};lc.prototype.ValueTypeName="color";var ts=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}};ts.prototype.ValueTypeName="number";var Ph=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Di.slerpFlat(s,0,o,c-a,o,c,l);return s}},ns=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends vi{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=_o;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}};Ds.prototype.ValueTypeName="vector";var cc=class{constructor(e="",t=-1,n=[],i=ry){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ab(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(vi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=nb(l);l=wx(l,1,u),c=wx(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ts(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ob(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return Ds;case"color":return lc;case"quaternion":return ns;case"bool":case"boolean":return es;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function ab(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ob(r.type);if(r.times===void 0){let n=[],i=[];ib(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),ql(r.settings)&&(t.settings={inTangents:Cs(r.settings.inTangents,Float32Array),outTangents:Cs(r.settings.outTangents,Float32Array)}),t}var yr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Ax(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Ax(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Ax(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ih=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vy=new Ih,Er=class{constructor(e){this.manager=e!==void 0?e:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r={},Up=class extends Error{constructor(e,t){super(e),this.response=t}},Ba=class extends Er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=yr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if($r[e]!==void 0){$r[e].push({onLoad:t,onProgress:n,onError:i});return}$r[e]=[],$r[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$r[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:T,value:v})=>{if(T)m.close();else{_+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let S=0,x=u.length;S<x;S++){let b=u[S];b.onProgress&&b.onProgress(M)}m.enqueue(v),y()}},T=>{m.error(T)})}}});return new Response(p)}else throw new Up(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{yr.add(`file:${e}`,c);let u=$r[e];delete $r[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=$r[e];if(u===void 0)throw this.manager.itemError(e),c;delete $r[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=new WeakMap,Lh=class extends Er{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=ga.get(o);h===void 0&&(h=[],ga.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=ba("img");function l(){u(),t&&t(this);let h=ga.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ga.delete(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),yr.remove(`image:${e}`);let f=ga.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}ga.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yr.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Mo=class extends Er{constructor(e){super(e)}load(e,t,n,i){let s=new wn,o=new Lh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ka=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Cp=new Je,Rx=new W,Cx=new W,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rx),Cx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Cp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cp,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Ma||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sh=new W,oh=new Di,xr=new W,uc=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sh,oh,xr),xr.x===1&&xr.y===1&&xr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sh,oh,xr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sh,oh,xr),xr.x===1&&xr.y===1&&xr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sh,oh,xr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Rs=new W,Px=new Ze,Ix=new Ze,Mn=class extends uc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,Px,Ix),t.subVectors(Ix,Px)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ql*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bp=class extends za{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hc=class extends ka{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Bp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},kp=class extends za{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},fc=class extends ka{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bo=class extends uc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zp=class extends za{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new zp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pp=new WeakMap,dc=class extends Er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Pp.has(o)===!0?(i&&i(Pp.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yr.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Pp.set(l,c),yr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});yr.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _a=-90,xa=1,Ha=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mn(_a,xa,e,t);i.layers=this.layers,this.add(i);let s=new Mn(_a,xa,e,t);s.layers=this.layers,this.add(s);let o=new Mn(_a,xa,e,t);o.layers=this.layers,this.add(o);let a=new Mn(_a,xa,e,t);a.layers=this.layers,this.add(a);let l=new Mn(_a,xa,e,t);l.layers=this.layers,this.add(l);let c=new Mn(_a,xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dh=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vm="\\[\\]\\.:\\/",lb=new RegExp("["+vm+"]","g"),Sm="[^"+vm+"]",cb="[^"+vm.replace("\\.","")+"]",ub=/((?:WC+[\/:])*)/.source.replace("WC",Sm),hb=/(WCOD+)?/.source.replace("WCOD",cb),fb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sm),db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sm),pb=new RegExp("^"+ub+hb+fb+db+"$"),mb=["material","materials","bones","map"],ah=["__proto__","constructor","prototype"],Hp=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lb,"")}static parseTrackName(e){let t=pb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);mb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ah.includes(n)||ah.includes(t.objectIndex)||ah.includes(i)||ah.includes(s)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Hp;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zR=new Float32Array(1);var Lx=new Je,pc=class{constructor(e,t,n=0,i=1/0){this.ray=new Ps(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lx),this}intersectObject(e,t=!0,n=[]){return Vp(e,this,n,t),n.sort(Dx),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Vp(e[i],this,n,t);return n.sort(Dx),n}};function Dx(r,e){return r.distance-e.distance}function Vp(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Vp(s[o],e,t,!0)}}var Am=class Am{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Am.prototype.isMatrix2=!0;var Gp=Am;function Mm(r,e,t,n){let i=gb(n);switch(t){case lm:return r*e;case kh:return r*e/i.components*i.byteLength;case zh:return r*e/i.components*i.byteLength;case Fs:return r*e*2/i.components*i.byteLength;case Hh:return r*e*2/i.components*i.byteLength;case cm:return r*e*3/i.components*i.byteLength;case Yi:return r*e*4/i.components*i.byteLength;case Vh:return r*e*4/i.components*i.byteLength;case vc:case Sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Mc:case bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wh:case qh:return Math.max(r,16)*Math.max(e,8)/4;case Gh:case Xh:return Math.max(r,8)*Math.max(e,8)/2;case Qh:case Yh:case $h:case Zh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Kh:case wc:case Jh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ef:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case tf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case nf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case rf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case sf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case of:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case af:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case lf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case cf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case uf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case hf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ff:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case df:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case pf:case mf:case gf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case _f:case xf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Tc:case yf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gb(r){switch(r){case Si:case rm:return{byteLength:1,components:1};case Xa:case sm:case ar:return{byteLength:2,components:1};case Uh:case Bh:return{byteLength:2,components:4};case or:case Oh:case hi:return{byteLength:4,components:1};case om:case am:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vy(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function xb(r){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=r.HALF_FLOAT;else if(u instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=r.SHORT;else if(u instanceof Uint32Array)g=r.UNSIGNED_INT;else if(u instanceof Int32Array)g=r.INT;else if(u instanceof Int8Array)g=r.BYTE;else if(u instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(r.bindBuffer(u,l),f.length===0)r.bufferSubData(u,0,h);else{f.sort(i);let d=0;for(let g=1;g<f.length;g++){let _=f[d],p=f[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let p=f[g];r.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var yb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vb=`#ifdef USE_ALPHAHASH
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
#endif`,Sb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tb=`#ifdef USE_AOMAP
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
#endif`,Eb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ab=`#ifdef USE_BATCHING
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
#endif`,Rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ib=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lb=`#ifdef USE_IRIDESCENCE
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
#endif`,Db=`#ifdef USE_BUMPMAP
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
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vb=`#define PI 3.141592653589793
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
} // validated`,Gb=`vec3 transformedNormal = objectNormal;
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
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$b=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ew=`#ifdef USE_ENVMAP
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
#endif`,tw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sw=`#ifdef USE_GRADIENTMAP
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
}`,ow=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uw=`#ifdef USE_ANISOTROPY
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
#endif`,hw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mw=`PhysicalMaterial material;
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
#endif`,gw=`uniform sampler2D dfgLUT;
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
}`,_w=`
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
#endif`,xw=`#if defined( RE_IndirectDiffuse )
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
#endif`,yw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ww=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ew=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Aw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rw=`#if defined( USE_POINTS_UV )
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
#endif`,Cw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nw=`#ifdef USE_MORPHTARGETS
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
#endif`,Fw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ow=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hw=`#ifdef USE_NORMALMAP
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
#endif`,Vw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ww=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$w=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iT=`float getShadowMask() {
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
}`,rT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sT=`#ifdef USE_SKINNING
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
#endif`,oT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aT=`#ifdef USE_SKINNING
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
#endif`,lT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fT=`#ifdef USE_TRANSMISSION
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
#endif`,dT=`#ifdef USE_TRANSMISSION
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
#endif`,pT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_T=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yT=`uniform sampler2D t2D;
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
}`,vT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ST=`uniform float backgroundBlurriness;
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
}`,MT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wT=`#include <common>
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
}`,TT=`#if DEPTH_PACKING == 3200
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
}`,ET=`#define DISTANCE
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
}`,AT=`#define DISTANCE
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
}`,RT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PT=`uniform float scale;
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
}`,IT=`uniform vec3 diffuse;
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
}`,LT=`#include <common>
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
}`,DT=`uniform vec3 diffuse;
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
}`,NT=`#define LAMBERT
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
}`,FT=`#define LAMBERT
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
}`,OT=`#define MATCAP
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
}`,UT=`#define MATCAP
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
}`,BT=`#define NORMAL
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
}`,kT=`#define NORMAL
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
}`,zT=`#define PHONG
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
}`,HT=`#define PHONG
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
}`,VT=`#define STANDARD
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
}`,GT=`#define STANDARD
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
}`,WT=`#define TOON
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
}`,XT=`#define TOON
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
}`,qT=`uniform float size;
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
}`,QT=`uniform vec3 diffuse;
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
}`,YT=`#include <common>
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
}`,KT=`uniform vec3 color;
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
}`,$T=`uniform float rotation;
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
}`,ZT=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:yb,alphahash_pars_fragment:vb,alphamap_fragment:Sb,alphamap_pars_fragment:Mb,alphatest_fragment:bb,alphatest_pars_fragment:wb,aomap_fragment:Tb,aomap_pars_fragment:Eb,batching_pars_vertex:Ab,batching_vertex:Rb,begin_vertex:Cb,beginnormal_vertex:Pb,bsdfs:Ib,iridescence_fragment:Lb,bumpmap_pars_fragment:Db,clipping_planes_fragment:Nb,clipping_planes_pars_fragment:Fb,clipping_planes_pars_vertex:Ob,clipping_planes_vertex:Ub,color_fragment:Bb,color_pars_fragment:kb,color_pars_vertex:zb,color_vertex:Hb,common:Vb,defaultnormal_vertex:Gb,displacementmap_pars_vertex:Wb,displacementmap_vertex:Xb,emissivemap_fragment:qb,emissivemap_pars_fragment:Qb,colorspace_fragment:Yb,colorspace_pars_fragment:Kb,envmap_fragment:$b,envmap_common_pars_fragment:Zb,envmap_pars_fragment:Jb,envmap_pars_vertex:jb,envmap_physical_pars_fragment:uw,envmap_vertex:ew,fog_vertex:tw,fog_pars_vertex:nw,fog_fragment:iw,fog_pars_fragment:rw,gradientmap_pars_fragment:sw,lightmap_pars_fragment:ow,lights_lambert_fragment:aw,lights_lambert_pars_fragment:lw,lights_pars_begin:cw,lights_toon_fragment:hw,lights_toon_pars_fragment:fw,lights_phong_fragment:dw,lights_phong_pars_fragment:pw,lights_physical_fragment:mw,lights_physical_pars_fragment:gw,lights_fragment_begin:_w,lights_fragment_maps:xw,lights_fragment_end:yw,lightprobes_pars_fragment:vw,logdepthbuf_fragment:Sw,logdepthbuf_pars_fragment:Mw,logdepthbuf_pars_vertex:bw,logdepthbuf_vertex:ww,map_fragment:Tw,map_pars_fragment:Ew,map_particle_fragment:Aw,map_particle_pars_fragment:Rw,metalnessmap_fragment:Cw,metalnessmap_pars_fragment:Pw,morphinstance_vertex:Iw,morphcolor_vertex:Lw,morphnormal_vertex:Dw,morphtarget_pars_vertex:Nw,morphtarget_vertex:Fw,normal_fragment_begin:Ow,normal_fragment_maps:Uw,normal_pars_fragment:Bw,normal_pars_vertex:kw,normal_vertex:zw,normalmap_pars_fragment:Hw,clearcoat_normal_fragment_begin:Vw,clearcoat_normal_fragment_maps:Gw,clearcoat_pars_fragment:Ww,iridescence_pars_fragment:Xw,opaque_fragment:qw,packing:Qw,premultiplied_alpha_fragment:Yw,project_vertex:Kw,dithering_fragment:$w,dithering_pars_fragment:Zw,roughnessmap_fragment:Jw,roughnessmap_pars_fragment:jw,shadowmap_pars_fragment:eT,shadowmap_pars_vertex:tT,shadowmap_vertex:nT,shadowmask_pars_fragment:iT,skinbase_vertex:rT,skinning_pars_vertex:sT,skinning_vertex:oT,skinnormal_vertex:aT,specularmap_fragment:lT,specularmap_pars_fragment:cT,tonemapping_fragment:uT,tonemapping_pars_fragment:hT,transmission_fragment:fT,transmission_pars_fragment:dT,uv_pars_fragment:pT,uv_pars_vertex:mT,uv_vertex:gT,worldpos_vertex:_T,background_vert:xT,background_frag:yT,backgroundCube_vert:vT,backgroundCube_frag:ST,cube_vert:MT,cube_frag:bT,depth_vert:wT,depth_frag:TT,distance_vert:ET,distance_frag:AT,equirect_vert:RT,equirect_frag:CT,linedashed_vert:PT,linedashed_frag:IT,meshbasic_vert:LT,meshbasic_frag:DT,meshlambert_vert:NT,meshlambert_frag:FT,meshmatcap_vert:OT,meshmatcap_frag:UT,meshnormal_vert:BT,meshnormal_frag:kT,meshphong_vert:zT,meshphong_frag:HT,meshphysical_vert:VT,meshphysical_frag:GT,meshtoon_vert:WT,meshtoon_frag:XT,points_vert:qT,points_frag:QT,shadow_vert:YT,shadow_frag:KT,sprite_vert:$T,sprite_frag:ZT},Pc=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new rc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jr(5,5,5),s=new wr({name:"CubemapFromEquirect",uniforms:Ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:To});s.uniforms.tEquirect.value=t;let o=new ln(i,s),a=t.minFilter;return t.minFilter===Rr&&(t.minFilter=bn),new Ha(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},wf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ha(1,10,null),this._boxMesh=new ln(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=My(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=My(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tf(r,e,t){return new Pc(r,{minFilter:Rr,generateMipmaps:e,type:ar,colorSpace:li,depthBuffer:t})}function $a(r,e,t){return new wr({name:r,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:ui,blending:To,depthTest:!1,depthWrite:!1})}function Sy(r){return $a(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function My(r){return $a(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var JT=256,by=256,jT=512,Pm=class{constructor(e){this._cubeMapGenerator=new wf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Ac(6/s),16),JT),a=Math.min(2*o,by),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tf(o,!1,!1),n.texture.minFilter=bn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eE());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ss||e.mapping===Ns?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ac(i),by),jT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tf(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eE(){return $a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Lr={basic:{uniforms:Zn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Zn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Zn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Zn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Zn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Zn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Zn([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Zn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Zn([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Zn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Zn([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Zn([Ce.common,Ce.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Zn([Ce.lights,Ce.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Lr.physical={uniforms:Zn([Lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Mf={r:0,b:0,g:0},tE=new Je,Gy=new je;Gy.set(-1,0,0,0,1,0,0,0,1);function nE(r,e,t,n,i,s){let o=new Be(0),a=i===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,g=null;function _(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ss||x===Ns||x===_c||x===xc)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(M):S=e.get(S)}return S}function p(M){let S=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let b=M.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Pm(r)),x.renderTarget=g.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(M){let S=!1,x=_(M);x===null?T(o,a):x&&x.isColor&&(T(x,1),S=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(M,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ln(new jr(1,1,1),new wr({name:"BackgroundCubeMaterial",uniforms:Ro(Lr.backgroundCube.uniforms),vertexShader:Lr.backgroundCube.vertexShader,fragmentShader:Lr.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tE.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gy),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==Rt,(u!==x||h!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ln(new sr(2,2),new wr({name:"BackgroundMaterial",uniforms:Ro(Lr.background.uniforms),vertexShader:Lr.background.vertexShader,fragmentShader:Lr.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function T(M,S){M.getRGB(Mf,ym(r)),t.buffers.color.setClear(Mf.r,Mf.g,Mf.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,T(o,a)},render:m,addToRenderList:y,dispose:v}}function iE(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(D,I,N,F,V){let Q=!1,k=h(D,F,N,I);s!==k&&(s=k,c(s.object)),Q=d(D,F,N,V),Q&&g(D,F,N,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(D,I,N,F),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function u(D){return r.deleteVertexArray(D)}function h(D,I,N,F){let V=F.wireframe===!0,Q=n[I.id];Q===void 0&&(Q={},n[I.id]=Q);let k=D.isInstancedMesh===!0?D.id:0,J=Q[k];J===void 0&&(J={},Q[k]=J);let q=J[N.id];q===void 0&&(q={},J[N.id]=q);let P=q[V];return P===void 0&&(P=f(l()),q[V]=P),P}function f(D){let I=[],N=[],F=[];for(let V=0;V<t;V++)I[V]=0,N[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:F,object:D,attributes:{},index:null}}function d(D,I,N,F){let V=s.attributes,Q=I.attributes,k=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let de=V[q],ve=Q[q];if(ve===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ve=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ve=D.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function g(D,I,N,F){let V={},Q=I.attributes,k=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let de=Q[q];de===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(de=D.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),V[q]=ve,k++}s.attributes=V,s.attributesNum=k,s.index=F}function _(){let D=s.newAttributes;for(let I=0,N=D.length;I<N;I++)D[I]=0}function p(D){m(D,0)}function m(D,I){let N=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;N[D]=1,F[D]===0&&(r.enableVertexAttribArray(D),F[D]=1),V[D]!==I&&(r.vertexAttribDivisor(D,I),V[D]=I)}function y(){let D=s.newAttributes,I=s.enabledAttributes;for(let N=0,F=I.length;N<F;N++)I[N]!==D[N]&&(r.disableVertexAttribArray(N),I[N]=0)}function T(D,I,N,F,V,Q,k){k===!0?r.vertexAttribIPointer(D,I,N,V,Q):r.vertexAttribPointer(D,I,N,F,V,Q)}function v(D,I,N,F){_();let V=F.attributes,Q=N.getAttributes(),k=I.defaultAttributeValues;for(let J in Q){let q=Q[J];if(q.location>=0){let P=V[J];if(P===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(P=D.instanceColor)),P!==void 0){let de=P.normalized,ve=P.itemSize,Ge=e.get(P);if(Ge===void 0)continue;let $=Ge.buffer,_e=Ge.type,we=Ge.bytesPerElement,Me=_e===r.INT||_e===r.UNSIGNED_INT||P.gpuType===Oh;if(P.isInterleavedBufferAttribute){let Y=P.data,ce=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Xe=P.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)m(q.location+be,Y.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let be=0;be<q.locationSize;be++)p(q.location+be);r.bindBuffer(r.ARRAY_BUFFER,$);for(let be=0;be<q.locationSize;be++)T(q.location+be,ve/q.locationSize,_e,de,ce*we,(Xe+ve/q.locationSize*be)*we,Me)}else{if(P.isInstancedBufferAttribute){for(let Y=0;Y<q.locationSize;Y++)m(q.location+Y,P.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Y=0;Y<q.locationSize;Y++)p(q.location+Y);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Y=0;Y<q.locationSize;Y++)T(q.location+Y,ve/q.locationSize,_e,de,ve*we,ve/q.locationSize*Y*we,Me)}}else if(k!==void 0){let de=k[J];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(q.location,de);break;case 3:r.vertexAttrib3fv(q.location,de);break;case 4:r.vertexAttrib4fv(q.location,de);break;default:r.vertexAttrib1fv(q.location,de)}}}}y()}function M(){C();for(let D in n){let I=n[D];for(let N in I){let F=I[N];for(let V in F){let Q=F[V];for(let k in Q)u(Q[k].object),delete Q[k];delete F[V]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let I=n[D.id];for(let N in I){let F=I[N];for(let V in F){let Q=F[V];for(let k in Q)u(Q[k].object),delete Q[k];delete F[V]}}delete n[D.id]}function x(D){for(let I in n){let N=n[I];for(let F in N){let V=N[F];if(V[D.id]===void 0)continue;let Q=V[D.id];for(let k in Q)u(Q[k].object),delete Q[k];delete V[D.id]}}}function b(D){for(let I in n){let N=n[I],F=D.isInstancedMesh===!0?D.id:0,V=N[F];if(V!==void 0){for(let Q in V){let k=V[Q];for(let J in k)u(k[J].object),delete k[J];delete V[Q]}delete N[F],Object.keys(N).length===0&&delete n[I]}}}function C(){R(),o=!0,s!==i&&(s=i,c(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function rE(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function sE(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Yi&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Si&&x!==hi&&!b&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:M,samples:S}}function oE(r){let e=this,t=null,n=0,i=!1,s=!1,o=new ir,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:n,T=y*4,v=m.clippingState||null;l.value=v,v=u(g,f,T,d);for(let M=0;M!==T;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,v=d;T!==_;++T,v+=4)o.copy(h[T]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var wy=256,aE=3,lE=20,Wy=256,Xy=16,cE=3,uE=new W,hE=new Be,Ka=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=uE}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(hE));let p=new Ha(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wy,Ac(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Ns?this._setSize(e.image.length===0?wy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tf(e,!1,!1),n=Math.log2(e)-aE;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fE(),this._integrationMaterial=dE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Xy);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-cE)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Wy*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pE());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function fE(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wy}u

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
	`)}function dE(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xy}},`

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
	`)}function pE(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lE}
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
	`)}function mE(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===_c||d===xc)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new Pc(g.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===_c||d===xc,_=d===ss||d===Ns;if(g||_){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ka(r)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ka(r)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===_c?f.mapping=ss:d===xc&&(f.mapping=Ns),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function gE(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xi("WebGLRenderer: "+n+" extension not supported."),i}}}function _E(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let _=s.get(g);_&&(e.remove(_),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)e.update(_[p],r.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,T=p.count>=65535?Pa:Ca,v=new T(Math.ceil(y/3)*6,1),M=v.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,C=0;b<y;b+=3){let R=x[b+0],D=x[b+1],I=x[b+2];M[C++]=R,M[C++]=D,M[C++]=D,M[C++]=I,M[C++]=I,M[C++]=R}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,R=x+1,D=x+2;M[b++]=C,M[b++]=R,M[b++]=R,M[b++]=D,M[b++]=D,M[b++]=C}}v.version=m;let S=s.get(g);S&&e.remove(S),s.set(g,v)}function f(g){let _=s.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return s.get(g)}function d(){for(let g in i){let _=i[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function xE(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){r.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yE(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function vE(r,e,t){let n=new WeakMap,i=new vt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=a.attributes.position.count*T,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*M*4*h),x=new Zl(S,v,M,h);x.type=hi,x.needsUpdate=!0;let b=T*4;for(let R=0;R<h;R++){let D=p[R],I=m[R],N=y[R],F=v*M*4*R;for(let V=0;V<D.count;V++){let Q=V*b;d===!0&&(i.fromBufferAttribute(D,V),S[F+Q+0]=i.x,S[F+Q+1]=i.y,S[F+Q+2]=i.z,S[F+Q+3]=0),g===!0&&(i.fromBufferAttribute(I,V),S[F+Q+4]=i.x,S[F+Q+5]=i.y,S[F+Q+6]=i.z,S[F+Q+7]=0),_===!0&&(i.fromBufferAttribute(N,V),S[F+Q+8]=i.x,S[F+Q+9]=i.y,S[F+Q+10]=i.z,S[F+Q+11]=N.itemSize===4?i.w:1)}}f={count:h,texture:x,size:new Ze(v,M)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function SE(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ME={[Zp]:"LINEAR_TONE_MAPPING",[Jp]:"REINHARD_TONE_MAPPING",[jp]:"CINEON_TONE_MAPPING",[em]:"ACES_FILMIC_TONE_MAPPING",[nm]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[tm]:"CUSTOM_TONE_MAPPING"};function bE(r,e,t,n,i,s){let o=new ci(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new pn;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let h=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ln(u,h),d=new bo(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,T=[],v=!1,M=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<T.length;b++){let C=T[b];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){T=S,v=T.length>0&&T[0].isRenderPass===!0;let x=o.width,b=o.height;T.length>0&&a===null&&(a=new ci(x,b,{type:ar,depthBuffer:!1,stencilBuffer:!1}),l=new ci(x,b,{type:ar,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Jr(x,b),s===!0&&(c.format=Cr,c.type=Ao)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(x,b),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===Ar&&T.length===0)return!1;if(y=x,x!==null){let b=x.width,C=x.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return v===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Ar,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=m,p=!0;let x=performance.now(),b=(x-M)/1e3;M=x;let C=o,R=a;for(let D=0;D<T.length;D++){let I=T[D];I.enabled!==!1&&(I.render(S,R,C,b),I.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,h.defines={},ut.getTransfer(g)===Rt&&(h.defines.SRGB_TRANSFER="");let D=ME[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var qy=new wn,Qy=new Jr(1,1),Yy=new sc(1),Ky=new Zl,$y=new yh,Zy=new rc,Ty=[],Ey=[],Ay=new Float32Array(16),Ry=new Float32Array(9),Cy=new Float32Array(4);function Za(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ty[i];if(s===void 0&&(s=new Float32Array(i),Ty[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Tn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function En(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Af(r,e){let t=Ey[e];t===void 0&&(t=new Int32Array(e),Ey[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function wE(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function TE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;r.uniform2fv(this.addr,e),En(t,e)}}function EE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;r.uniform3fv(this.addr,e),En(t,e)}}function AE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;r.uniform4fv(this.addr,e),En(t,e)}}function RE(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Cy.set(n),r.uniformMatrix2fv(this.addr,!1,Cy),En(t,n)}}function CE(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ry.set(n),r.uniformMatrix3fv(this.addr,!1,Ry),En(t,n)}}function PE(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ay.set(n),r.uniformMatrix4fv(this.addr,!1,Ay),En(t,n)}}function IE(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function LE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;r.uniform2iv(this.addr,e),En(t,e)}}function DE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;r.uniform3iv(this.addr,e),En(t,e)}}function NE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;r.uniform4iv(this.addr,e),En(t,e)}}function FE(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function OE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;r.uniform2uiv(this.addr,e),En(t,e)}}function UE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;r.uniform3uiv(this.addr,e),En(t,e)}}function BE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;r.uniform4uiv(this.addr,e),En(t,e)}}function Rf(r){return r.version===0&&(r.compareFunction=dm,r.needsUpdate=!0),r}function kE(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Rf(Qy):s=qy,t.setTexture2D(e||s,i)}function zE(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$y,i)}function HE(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Rf(Yy):s=Zy,t.setTextureCube(e||s,i)}function VE(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ky,i)}function GE(r){switch(r){case 5126:return wE;case 35664:return TE;case 35665:return EE;case 35666:return AE;case 35674:return RE;case 35675:return CE;case 35676:return PE;case 5124:case 35670:return IE;case 35667:case 35671:return LE;case 35668:case 35672:return DE;case 35669:case 35673:return NE;case 5125:return FE;case 36294:return OE;case 36295:return UE;case 36296:return BE;case 35678:case 36198:case 36298:case 36306:case 35682:return kE;case 35679:case 36299:case 36307:return zE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return VE}}function WE(r,e){r.uniform1fv(this.addr,e)}function XE(r,e){let t=Za(e,this.size,2);r.uniform2fv(this.addr,t)}function qE(r,e){let t=Za(e,this.size,3);r.uniform3fv(this.addr,t)}function QE(r,e){let t=Za(e,this.size,4);r.uniform4fv(this.addr,t)}function YE(r,e){let t=Za(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function KE(r,e){let t=Za(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $E(r,e){let t=Za(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ZE(r,e){r.uniform1iv(this.addr,e)}function JE(r,e){r.uniform2iv(this.addr,e)}function jE(r,e){r.uniform3iv(this.addr,e)}function eA(r,e){r.uniform4iv(this.addr,e)}function tA(r,e){r.uniform1uiv(this.addr,e)}function nA(r,e){r.uniform2uiv(this.addr,e)}function iA(r,e){r.uniform3uiv(this.addr,e)}function rA(r,e){r.uniform4uiv(this.addr,e)}function sA(r,e,t){let n=this.cache,i=e.length,s=Af(t,i);Tn(n,s)||(r.uniform1iv(this.addr,s),En(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Rf(Qy):o=qy;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function oA(r,e,t){let n=this.cache,i=e.length,s=Af(t,i);Tn(n,s)||(r.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$y,s[o])}function aA(r,e,t){let n=this.cache,i=e.length,s=Af(t,i);Tn(n,s)||(r.uniform1iv(this.addr,s),En(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Rf(Yy):o=Zy;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function lA(r,e,t){let n=this.cache,i=e.length,s=Af(t,i);Tn(n,s)||(r.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ky,s[o])}function cA(r){switch(r){case 5126:return WE;case 35664:return XE;case 35665:return qE;case 35666:return QE;case 35674:return YE;case 35675:return KE;case 35676:return $E;case 5124:case 35670:return ZE;case 35667:case 35671:return JE;case 35668:case 35672:return jE;case 35669:case 35673:return eA;case 5125:return tA;case 36294:return nA;case 36295:return iA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return sA;case 35679:case 36299:case 36307:return oA;case 35680:case 36300:case 36308:case 36293:return aA;case 36289:case 36303:case 36311:case 36292:return lA}}var Im=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=GE(t.type)}},Lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cA(t.type)}},Dm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Rm=/(\w+)(\])?(\[|\.)?/g;function Py(r,e){r.seq.push(e),r.map[e.id]=e}function uA(r,e,t){let n=r.name,i=n.length;for(Rm.lastIndex=0;;){let s=Rm.exec(n),o=Rm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Py(t,c===void 0?new Im(a,r,e):new Lm(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Dm(a),Py(t,h)),t=h}}}var Ya=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uA(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Iy(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var hA=37297,fA=0;function dA(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ly=new je;function pA(r){ut._getMatrix(Ly,ut.workingColorSpace,r);let e=`mat3( ${Ly.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(r)){case Kl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Dy(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+dA(r.getShaderSource(e),a)}else return s}function mA(r,e){let t=pA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gA={[Zp]:"Linear",[Jp]:"Reinhard",[jp]:"Cineon",[em]:"ACESFilmic",[nm]:"AgX",[gc]:"Neutral",[tm]:"Custom"};function _A(r,e){let t=gA[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bf=new W;function xA(){ut.getLuminanceCoefficients(bf);let r=bf.x.toFixed(4),e=bf.y.toFixed(4),t=bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function vA(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SA(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Cc(r){return r!==""}function Ny(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fy(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nm(r){return r.replace(MA,bA)}function bA(r,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nm(t)}var wA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oy(r){return r.replace(wA,TA)}function TA(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Uy(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var EA={[mc]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function AA(r){return EA[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RA={[Ns]:"ENVMAP_MODE_REFRACTION"};function CA(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":RA[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PA={[$p]:"ENVMAP_BLENDING_MULTIPLY",[ty]:"ENVMAP_BLENDING_MIX",[ny]:"ENVMAP_BLENDING_ADD"};function IA(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":PA[r.combine]||"ENVMAP_BLENDING_NONE"}function LA(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=AA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CA(t),h=IA(t),f=yA(t),d=vA(s),g=i.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Cc).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Cc).join(`
`),p.length>0&&(p+=`
`)):(_=[Uy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),p=[Uy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ar?_A("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,mA("linearToOutputTexel",t.outputColorSpace),xA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cc).join(`
`)),o=Nm(o),o=Ny(o,t),o=Fy(o,t),a=Nm(a),a=Ny(a,t),a=Fy(a,t),o=Oy(o),a=Oy(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,T=m+p+a,v=Iy(i,i.VERTEX_SHADER,y),M=Iy(i,i.FRAGMENT_SHADER,T);i.attachShader(g,v),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(R){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",I=i.getShaderInfoLog(v)||"",N=i.getShaderInfoLog(M)||"",F=D.trim(),V=I.trim(),Q=N.trim(),k=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,v,M);else{let q=Dy(i,v,"vertex"),P=Dy(i,M,"fragment");We("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+q+`
`+P)}else F!==""?ke("WebGLProgram: Program Info Log:",F):(V===""||Q==="")&&(J=!1);J&&(R.diagnostics={runnable:k,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(v),i.deleteShader(M),x=new Ya(i,g),b=SA(i,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,hA)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=M,this}var DA=0,Fm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Om(e),t.set(e,n)),n}},Om=class{constructor(e){this.id=DA++,this.code=e,this.usedTimes=0}};function NA(r){return r===Fs||r===wc||r===Tc}function FA(r,e,t,n,i,s){let o=new Ea,a=new Fm,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,C,R,D,I){let N=R.fog,F=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||V,Q),J=f[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let P=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,de=P!==void 0?P.length:0,ve=0;F.morphAttributes.position!==void 0&&(ve=1),F.morphAttributes.normal!==void 0&&(ve=2),F.morphAttributes.color!==void 0&&(ve=3);let Ge,$,_e,we;if(J){let se=Lr[J];Ge=se.vertexShader,$=se.fragmentShader}else{Ge=x.vertexShader,$=x.fragmentShader;let se=a.getVertexShaderStage(x),Te=a.getFragmentShaderStage(x);a.update(x,se,Te),_e=se.id,we=Te.id}let Me=r.getRenderTarget(),Y=r.state.buffers.depth.getReversed(),ce=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,be=!!x.map,ze=!!x.matcap,De=!!k,Ee=De&&k.isPMREMTexture===!0,nt=!!x.aoMap,Qe=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,Ye=!!x.normalMap,Le=!!x.displacementMap,rt=!!x.emissiveMap,Ve=!!x.metalnessMap,Mt=!!x.roughnessMap,Lt=x.anisotropy>0,z=x.clearcoat>0,mt=x.diffuseRoughness>0,it=x.dispersion>0,qe=x.retroreflectivity>0,xe=x.iridescence>0,xt=x.sheen>0,B=x.transmission>0,ue=Lt&&!!x.anisotropyMap,A=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,U=z&&!!x.clearcoatRoughnessMap,ne=mt&&!!x.diffuseRoughnessMap,j=xe&&!!x.iridescenceMap,he=xe&&!!x.iridescenceThicknessMap,ae=xt&&!!x.sheenColorMap,H=xt&&!!x.sheenRoughnessMap,G=!!x.specularMap,re=!!x.specularColorMap,ye=!!x.specularIntensityMap,L=B&&!!x.transmissionMap,ee=B&&!!x.thicknessMap,le=!!x.gradientMap,me=!!x.alphaMap,Se=x.alphaTest>0,oe=!!x.alphaHash,ge=!!x.extensions,ie=Ar;x.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ie=r.toneMapping);let fe=Ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,pe={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:$,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:ce,instancingColor:ce&&D.instanceColor!==null,instancingMorph:ce&&D.morphTexture!==null,outputColorSpace:Me===null?r.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:be,matcap:ze,envMap:De,envMapMode:De&&k.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?fe.length-1:null,envMapSize:Ee?fe[0].width:null,aoMap:nt,lightMap:Qe,bumpMap:Z,normalMap:Ye,displacementMap:Le,emissiveMap:rt,normalMapObjectSpace:Ye&&x.normalMapType===oy,normalMapTangentSpace:Ye&&x.normalMapType===vf,packedNormalMap:Ye&&x.normalMapType===vf&&NA(x.normalMap.format),metalnessMap:Ve,roughnessMap:Mt,anisotropy:Lt,anisotropyMap:ue,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:U,diffuseRoughness:mt,diffuseRoughnessMap:ne,dispersion:it,retroreflection:qe,iridescence:xe,iridescenceMap:j,iridescenceThicknessMap:he,sheen:xt,sheenColorMap:ae,sheenRoughnessMap:H,specularMap:G,specularColorMap:re,specularIntensityMap:ye,transmission:B,transmissionMap:L,thicknessMap:ee,gradientMap:le,opaque:x.transparent===!1&&x.blending===Ga&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:oe,combine:x.combine,mapUv:be&&d(x.map.channel),aoMapUv:nt&&d(x.aoMap.channel),lightMapUv:Qe&&d(x.lightMap.channel),bumpMapUv:Z&&d(x.bumpMap.channel),normalMapUv:Ye&&d(x.normalMap.channel),displacementMapUv:Le&&d(x.displacementMap.channel),emissiveMapUv:rt&&d(x.emissiveMap.channel),metalnessMapUv:Ve&&d(x.metalnessMap.channel),roughnessMapUv:Mt&&d(x.roughnessMap.channel),anisotropyMapUv:ue&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:H&&d(x.sheenRoughnessMap.channel),specularMapUv:G&&d(x.specularMap.channel),specularColorMapUv:re&&d(x.specularColorMap.channel),specularIntensityMapUv:ye&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:me&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ye||Lt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(be||me),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ve,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(se=>se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ie,decodeVideoTexture:be&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===ui,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ge&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],C;if(b){let R=Lr[b];C=xy.clone(R.uniforms)}else C=x.uniforms;return C}function T(x,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new LA(r,b,x,i),c.push(C),u.set(b,C)),C}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:S}}function OA(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function UA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function By(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ky(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,_,p,m){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},r[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=m),e++,y}function l(f,d,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let T=a(f,d,g,_,p,m);g.transmission>0?n.push(T):g.transparent===!0?i.push(T):t.push(T)}function c(f,d,g,_,p,m){let y=a(f,d,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||UA),n.length>1&&n.sort(d||By),i.length>1&&i.sort(d||By)}function h(){for(let f=e,d=r.length;f<d;f++){let g=r[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function BA(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new ky,r.set(n,[o])):i>=s.length?(o=new ky,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function kA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Be};break;case"SpotLight":t={position:new W,direction:new W,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new W,halfWidth:new W,halfHeight:new W};break}return r[e.id]=t,t}}}function zA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var HA=0;function VA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function GA(r){let e=new kA,t=zA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,s=new Je,o=new Je;function a(c){let u=0,h=0,f=0,d=0,g=0,_=0,p=0,m=0,y=0,T=0,v=0,M=0,S=0,x=0,b=0,C=0;c.sort(VA);for(let D=0,I=c.length;D<I;D++){let N=c[D],F=N.color,V=N.intensity,Q=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fs?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=F.r*V,h+=F.g*V,f+=F.b*V;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,P=t.get(N);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=P,n.sunShadowMap[g]=k;let de=q.getViewportCount();for(let ve=0;ve<de;ve++)n.sunShadowMatrix[_+ve]=q.getMatrix(ve),n.sunShadowCascade[_+ve]=q._cascadeData[ve];_+=de,g++}n.sun[d]=J,d++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,P=t.get(N);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=N.shadow.matrix,M++}n.directional[p]=J,p++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(F).multiplyScalar(V),J.distance=Q,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[y]=J;let q=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,q.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[y]=q.matrix,N.castShadow){let P=t.get(N);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.spotShadow[y]=P,n.spotShadowMap[y]=k,x++}y++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(F).multiplyScalar(V),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=J,T++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let q=N.shadow,P=t.get(N);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,P.shadowCameraNear=q.camera.near,P.shadowCameraFar=q.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=N.shadow.matrix,S++}n.point[m]=J,m++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(V),J.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[v]=J,v++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==T||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=T,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,n.version=HA++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let v=c[y];if(v.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(v.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function zy(r){let e=new GA(r),t=[],n=[],i=[];function s(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function WA(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new zy(r),e.set(i,[a])):s>=o.length?(a=new zy(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var XA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qA=`uniform sampler2D shadow_pass;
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
}`,QA=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],YA=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hy=new Je,Rc=new W,Cm=new W;function KA(r,e,t){let n=new Ls,i=new Ze,s=new Ze,o=new vt,a=new wh,l=new Th,c={},u=t.maxTextureSize,h={[Qi]:ui,[ui]:Qi,[$n]:$n},f=new wr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:XA,fragmentShader:qA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ln(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let m=this.type;this.render=function(S,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Ox&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mc);let C=r.getRenderTarget(),R=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),I=r.state;I.setBlending(To),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){let Q=S[F],k=Q.shadow;if(k===void 0){ke("WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let J=k.getFrameExtents();i.multiply(J),s.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/J.x),i.x=s.x*J.x,k.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/J.y),i.y=s.y*J.y,k.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Va){if(Q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ci(i.x,i.y,{format:Fs,type:ar,minFilter:bn,magFilter:bn,generateMipmaps:!1}),k.map.texture.name=Q.name+".shadowMap",k.map.depthTexture=new Jr(i.x,i.y,hi),k.map.depthTexture.name=Q.name+".shadowMapDepth",k.map.depthTexture.format=Sr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht}else Q.isPointLight?(k.map=new Pc(i.x),k.map.depthTexture=new sc(i.x,or)):(k.map=new ci(i.x,i.y),k.map.depthTexture=new Jr(i.x,i.y,or)),k.map.depthTexture.name=Q.name+".shadowMap",k.map.depthTexture.format=Sr,this.type===mc?(k.map.depthTexture.compareFunction=q?fm:hm,k.map.depthTexture.minFilter=bn,k.map.depthTexture.magFilter=bn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let P=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Q.isPointLight!==!0&&k.updateMatrices(Q,b);let de=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ve=0;ve<P;ve++){let Ge=k.getCamera(ve);if(Q.isPointLight){let $=k.camera,_e=k.matrix,we=Q.distance||$.far;we!==$.far&&($.far=we,$.updateProjectionMatrix()),Rc.setFromMatrixPosition(Q.matrixWorld),$.position.copy(Rc),Cm.copy($.position),Cm.add(QA[ve]),$.up.copy(YA[ve]),$.lookAt(Cm),$.updateMatrixWorld(),_e.makeTranslation(-Rc.x,-Rc.y,-Rc.z),Hy.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hy,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,ve),r.clear();else{ve===0&&(r.setRenderTarget(k.map),r.clear());let $=k.getViewport(ve);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),I.viewport(o)}n=k.getFrustum(ve),v(x,b,Ge,Q,de,this.type)}k.isPointLightShadow!==!0&&this.type===Va&&y(k,b),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(C,R,D)};function y(S,x){let b=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new ci(i.x,i.y,{format:Fs,type:ar}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,b,d,_,null)}function T(S,x,b,C){let R=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=R.uuid,N=x.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let V=F[N];V===void 0&&(V=R.clone(),F[N]=V,x.addEventListener("dispose",M)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Va?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=r.properties.get(R);I.light=b}return R}function v(S,x,b,C,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Va)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let F=e.update(S),V=S.material;if(Array.isArray(V)){let Q=F.groups;for(let k=0,J=Q.length;k<J;k++){let q=Q[k],P=V[q.materialIndex];if(P&&P.visible){let de=T(S,P,C,D);S.onBeforeShadow(r,S,x,b,F,de,q),r.renderBufferDirect(b,null,F,de,S,q),S.onAfterShadow(r,S,x,b,F,de,q)}}}else if(V.visible){let Q=T(S,V,C,D);S.onBeforeShadow(r,S,x,b,F,Q,null),r.renderBufferDirect(b,null,F,Q,S,null),S.onAfterShadow(r,S,x,b,F,Q,null)}}let N=S.children;for(let F=0,V=N.length;F<V;F++)v(N[F],x,b,C,R,D)}function M(S){S.target.removeEventListener("dispose",M);for(let b in c){let C=c[b],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function $A(r,e){function t(){let L=!1,ee=new vt,le=null,me=new vt(0,0,0,0);return{setMask:function(Se){le!==Se&&!L&&(r.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){L=Se},setClear:function(Se,oe,ge,ie,fe){fe===!0&&(Se*=ie,oe*=ie,ge*=ie),ee.set(Se,oe,ge,ie),me.equals(ee)===!1&&(r.clearColor(Se,oe,ge,ie),me.copy(ee))},reset:function(){L=!1,le=null,me.set(-1,0,0,0)}}}function n(){let L=!1,ee=!1,le=null,me=null,Se=null;return{setReversed:function(oe){if(ee!==oe){let ge=e.get("EXT_clip_control");oe?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ee=oe;let ie=Se;Se=null,this.setClear(ie)}},getReversed:function(){return ee},setTest:function(oe){oe?Y(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function(oe){le!==oe&&!L&&(r.depthMask(oe),le=oe)},setFunc:function(oe){if(ee&&(oe=gy[oe]),me!==oe){switch(oe){case uh:r.depthFunc(r.NEVER);break;case hh:r.depthFunc(r.ALWAYS);break;case fh:r.depthFunc(r.LESS);break;case va:r.depthFunc(r.LEQUAL);break;case dh:r.depthFunc(r.EQUAL);break;case ph:r.depthFunc(r.GEQUAL);break;case mh:r.depthFunc(r.GREATER);break;case gh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}me=oe}},setLocked:function(oe){L=oe},setClear:function(oe){Se!==oe&&(Se=oe,ee&&(oe=1-oe),r.clearDepth(oe))},reset:function(){L=!1,le=null,me=null,Se=null,ee=!1}}}function i(){let L=!1,ee=null,le=null,me=null,Se=null,oe=null,ge=null,ie=null,fe=null;return{setTest:function(pe){L||(pe?Y(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(pe){ee!==pe&&!L&&(r.stencilMask(pe),ee=pe)},setFunc:function(pe,se,Te){(le!==pe||me!==se||Se!==Te)&&(r.stencilFunc(pe,se,Te),le=pe,me=se,Se=Te)},setOp:function(pe,se,Te){(oe!==pe||ge!==se||ie!==Te)&&(r.stencilOp(pe,se,Te),oe=pe,ge=se,ie=Te)},setLocked:function(pe){L=pe},setClear:function(pe){fe!==pe&&(r.clearStencil(pe),fe=pe)},reset:function(){L=!1,ee=null,le=null,me=null,Se=null,oe=null,ge=null,ie=null,fe=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,T=null,v=null,M=null,S=null,x=null,b=new Be(0,0,0),C=0,R=!1,D=null,I=null,N=null,F=null,V=null,Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=J>=2);let P=null,de={},ve=r.getParameter(r.SCISSOR_BOX),Ge=r.getParameter(r.VIEWPORT),$=new vt().fromArray(ve),_e=new vt().fromArray(Ge);function we(L,ee,le,me){let Se=new Uint8Array(4),oe=r.createTexture();r.bindTexture(L,oe),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ge=0;ge<le;ge++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,me,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(ee+ge,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return oe}let Me={};Me[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),Me[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Me[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(r.DEPTH_TEST),o.setFunc(va),Ye(!1),Le(Wp),Y(r.CULL_FACE),Qe(To);function Y(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function ce(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function Xe(L,ee){return L===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===ee&&f[r.READ_FRAMEBUFFER]===ee?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ee),f[r.DRAW_FRAMEBUFFER]=ee,f[r.READ_FRAMEBUFFER]=ee,!0):f[L]===ee?!1:(r.bindFramebuffer(L,ee),f[L]=ee,!0)}function be(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),f[L]||null}function ze(L,ee){let le=g,me=!1;if(L){le=d.get(ee),le===void 0&&(le=[],d.set(ee,le));let Se=L.textures;if(le.length!==Se.length||le[0]!==r.COLOR_ATTACHMENT0){for(let oe=0,ge=Se.length;oe<ge;oe++)le[oe]=r.COLOR_ATTACHMENT0+oe;le.length=Se.length,me=!0}}else le[0]!==r.BACK&&(le[0]=r.BACK,me=!0);me&&r.drawBuffers(le)}function De(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let Ee={[Eo]:r.FUNC_ADD,[Bx]:r.FUNC_SUBTRACT,[kx]:r.FUNC_REVERSE_SUBTRACT};Ee[zx]=r.MIN,Ee[Hx]=r.MAX;let nt={[Vx]:r.ZERO,[Gx]:r.ONE,[Wx]:r.SRC_COLOR,[Yp]:r.SRC_ALPHA,[$x]:r.SRC_ALPHA_SATURATE,[Yx]:r.DST_COLOR,[qx]:r.DST_ALPHA,[Xx]:r.ONE_MINUS_SRC_COLOR,[Kp]:r.ONE_MINUS_SRC_ALPHA,[Kx]:r.ONE_MINUS_DST_COLOR,[Qx]:r.ONE_MINUS_DST_ALPHA,[Zx]:r.CONSTANT_COLOR,[Jx]:r.ONE_MINUS_CONSTANT_COLOR,[jx]:r.CONSTANT_ALPHA,[ey]:r.ONE_MINUS_CONSTANT_ALPHA};function Qe(L,ee,le,me,Se,oe,ge,ie,fe,pe){if(L===To){p===!0&&(ce(r.BLEND),p=!1);return}if(p===!1&&(Y(r.BLEND),p=!0),L!==Ux){if(L!==m||pe!==R){if((y!==Eo||M!==Eo)&&(r.blendEquation(r.FUNC_ADD),y=Eo,M=Eo),pe)switch(L){case Ga:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xp:r.blendFunc(r.ONE,r.ONE);break;case qp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Qp:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",L);break}else switch(L){case Ga:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xp:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case qp:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qp:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",L);break}T=null,v=null,S=null,x=null,b.set(0,0,0),C=0,m=L,R=pe}return}Se=Se||ee,oe=oe||le,ge=ge||me,(ee!==y||Se!==M)&&(r.blendEquationSeparate(Ee[ee],Ee[Se]),y=ee,M=Se),(le!==T||me!==v||oe!==S||ge!==x)&&(r.blendFuncSeparate(nt[le],nt[me],nt[oe],nt[ge]),T=le,v=me,S=oe,x=ge),(ie.equals(b)===!1||fe!==C)&&(r.blendColor(ie.r,ie.g,ie.b,fe),b.copy(ie),C=fe),m=L,R=!1}function Z(L,ee){L.side===$n?ce(r.CULL_FACE):Y(r.CULL_FACE);let le=L.side===ui;ee&&(le=!le),Ye(le),L.blending===Ga&&L.transparent===!1?Qe(To):Qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let me=L.stencilWrite;a.setTest(me),me&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Y(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){D!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),D=L)}function Le(L){L!==Nx?(Y(r.CULL_FACE),L!==I&&(L===Wp?r.cullFace(r.BACK):L===Fx?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),I=L}function rt(L){L!==N&&(k&&r.lineWidth(L),N=L)}function Ve(L,ee,le){L?(Y(r.POLYGON_OFFSET_FILL),(F!==ee||V!==le)&&(F=ee,V=le,o.getReversed()&&(ee=-ee,le=-le),r.polygonOffset(ee,le))):ce(r.POLYGON_OFFSET_FILL)}function Mt(L){L?Y(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)}function Lt(L){L===void 0&&(L=r.TEXTURE0+Q-1),P!==L&&(r.activeTexture(L),P=L)}function z(L,ee,le){le===void 0&&(P===null?le=r.TEXTURE0+Q-1:le=P);let me=de[le];me===void 0&&(me={type:void 0,texture:void 0},de[le]=me),(me.type!==L||me.texture!==ee)&&(P!==le&&(r.activeTexture(le),P=le),r.bindTexture(L,ee||Me[L]),me.type=L,me.texture=ee)}function mt(){let L=de[P];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function it(){try{r.compressedTexImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function qe(){try{r.compressedTexImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function xe(){try{r.texSubImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function xt(){try{r.texSubImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function B(){try{r.compressedTexSubImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function ue(){try{r.compressedTexSubImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function A(){try{r.texStorage2D(...arguments)}catch(L){We("WebGLState:",L)}}function w(){try{r.texStorage3D(...arguments)}catch(L){We("WebGLState:",L)}}function U(){try{r.texImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function ne(){try{r.texImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function j(L){return h[L]!==void 0?h[L]:r.getParameter(L)}function he(L,ee){h[L]!==ee&&(r.pixelStorei(L,ee),h[L]=ee)}function ae(L){$.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function H(L){_e.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function G(L,ee){let le=c.get(ee);le===void 0&&(le=new WeakMap,c.set(ee,le));let me=le.get(L);me===void 0&&(me=r.getUniformBlockIndex(ee,L.name),r.uniformBlockBinding(ee,me,me),le.set(L,me))}function re(L,ee,le){let Se=c.get(ee).get(L);l[Se]!==le&&(r.bindBufferBase(r.UNIFORM_BUFFER,Se,le),l[Se]=le)}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},P=null,de={},f={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,T=null,v=null,M=null,S=null,x=null,b=new Be(0,0,0),C=0,R=!1,D=null,I=null,N=null,F=null,V=null,$.set(0,0,r.canvas.width,r.canvas.height),_e.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:ce,bindFramebuffer:Xe,getBoundFramebuffer:be,drawBuffers:ze,useProgram:De,setBlending:Qe,setMaterial:Z,setFlipSided:Ye,setCullFace:Le,setLineWidth:rt,setPolygonOffset:Ve,setScissorTest:Mt,activeTexture:Lt,bindTexture:z,unbindTexture:mt,compressedTexImage2D:it,compressedTexImage3D:qe,texImage2D:U,texImage3D:ne,pixelStorei:he,getParameter:j,updateUBOMapping:G,uniformBlockBinding:re,texStorage2D:A,texStorage3D:w,texSubImage2D:xe,texSubImage3D:xt,compressedTexSubImage2D:B,compressedTexSubImage3D:ue,scissor:ae,viewport:H,reset:ye}}function ZA(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return p?new OffscreenCanvas(A,w):ba("canvas")}function y(A,w,U){let ne=1,j=ue(A);if((j.width>U||j.height>U)&&(ne=U/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(ne*j.width),ae=Math.floor(ne*j.height);f===void 0&&(f=m(he,ae));let H=w?m(he,ae):f;return H.width=he,H.height=ae,H.getContext("2d").drawImage(A,0,0,he,ae),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+ae+")."),H}else return"data"in A&&ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.type===hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function v(A){r.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(A,w,U,ne,j,he=!1){if(A!==null){if(r[A]!==void 0)return r[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ae;ne&&(ae=e.get("EXT_texture_norm16"),ae||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=w;if(w===r.RED&&(U===r.FLOAT&&(H=r.R32F),U===r.HALF_FLOAT&&(H=r.R16F),U===r.UNSIGNED_BYTE&&(H=r.R8),U===r.UNSIGNED_SHORT&&ae&&(H=ae.R16_EXT),U===r.SHORT&&ae&&(H=ae.R16_SNORM_EXT)),w===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(H=r.R8UI),U===r.UNSIGNED_SHORT&&(H=r.R16UI),U===r.UNSIGNED_INT&&(H=r.R32UI),U===r.BYTE&&(H=r.R8I),U===r.SHORT&&(H=r.R16I),U===r.INT&&(H=r.R32I)),w===r.RG&&(U===r.FLOAT&&(H=r.RG32F),U===r.HALF_FLOAT&&(H=r.RG16F),U===r.UNSIGNED_BYTE&&(H=r.RG8),U===r.UNSIGNED_SHORT&&ae&&(H=ae.RG16_EXT),U===r.SHORT&&ae&&(H=ae.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(H=r.RG8UI),U===r.UNSIGNED_SHORT&&(H=r.RG16UI),U===r.UNSIGNED_INT&&(H=r.RG32UI),U===r.BYTE&&(H=r.RG8I),U===r.SHORT&&(H=r.RG16I),U===r.INT&&(H=r.RG32I)),w===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(H=r.RGB8UI),U===r.UNSIGNED_SHORT&&(H=r.RGB16UI),U===r.UNSIGNED_INT&&(H=r.RGB32UI),U===r.BYTE&&(H=r.RGB8I),U===r.SHORT&&(H=r.RGB16I),U===r.INT&&(H=r.RGB32I)),w===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(H=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(H=r.RGBA16UI),U===r.UNSIGNED_INT&&(H=r.RGBA32UI),U===r.BYTE&&(H=r.RGBA8I),U===r.SHORT&&(H=r.RGBA16I),U===r.INT&&(H=r.RGBA32I)),w===r.RGB&&(U===r.UNSIGNED_SHORT&&ae&&(H=ae.RGB16_EXT),U===r.SHORT&&ae&&(H=ae.RGB16_SNORM_EXT),U===r.UNSIGNED_INT_5_9_9_9_REV&&(H=r.RGB9_E5),U===r.UNSIGNED_INT_10F_11F_11F_REV&&(H=r.R11F_G11F_B10F)),w===r.RGBA){let G=he?Kl:ut.getTransfer(j);U===r.FLOAT&&(H=r.RGBA32F),U===r.HALF_FLOAT&&(H=r.RGBA16F),U===r.UNSIGNED_BYTE&&(H=G===Rt?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT&&ae&&(H=ae.RGBA16_EXT),U===r.SHORT&&ae&&(H=ae.RGBA16_SNORM_EXT),U===r.UNSIGNED_SHORT_4_4_4_4&&(H=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(H=r.RGB5_A1)}return(H===r.R16F||H===r.R32F||H===r.RG16F||H===r.RG32F||H===r.RGBA16F||H===r.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function x(A,w){let U;return A?w===null||w===or||w===Ao?U=r.DEPTH24_STENCIL8:w===hi?U=r.DEPTH32F_STENCIL8:w===Xa&&(U=r.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===or||w===Ao?U=r.DEPTH_COMPONENT24:w===hi?U=r.DEPTH_COMPONENT32F:w===Xa&&(U=r.DEPTH_COMPONENT16),U}function b(A,w){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ht&&A.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function C(A){let w=new WeakRef(A);n.get(A).__ref=w,g.add(w),_.register(A,w,w)}function R(A){let w=n.get(A).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function D(A){N(A.target)}function I(A){F(A.target)}function N(A){A.removeEventListener("dispose",D),R(A),Q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function F(A){A.removeEventListener("dispose",I),R(A),J(A)}function V(){for(let A of g){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):N(w))}g.clear(),h.clear()}function Q(A){let w=n.get(A);if(w.__webglInit===void 0)return;let U=A.source,ne=d.get(U);if(ne){let j=ne[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(A),Object.keys(ne).length===0&&d.delete(U)}n.remove(A)}function k(A){let w=n.get(A);r.deleteTexture(w.__webglTexture);let U=A.source,ne=d.get(U);delete ne[w.__cacheKey],o.memory.textures--}function J(A){let w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let U=A.depthTexture;if(U&&U.renderTarget===A&&N(U),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let he=0;he<w.__webglFramebuffer[j].length;he++)r.deleteFramebuffer(w.__webglFramebuffer[j][he]);else r.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)r.deleteFramebuffer(w.__webglFramebuffer[j]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ne=A.textures;for(let j=0,he=ne.length;j<he;j++){let ae=n.get(ne[j]);ae.__webglTexture&&(r.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(ne[j])}n.remove(A)}let q=0;function P(){q=0}function de(){return q}function ve(A){q=A}function Ge(){let A=q;return A>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,A}function $(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function _e(A,w){let U=n.get(A);if(A.isVideoTexture&&xt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let ne=A.image;if(ne===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(U,A,w);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+w)}function we(A,w){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Qe(U,A,w);return}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+w)}function Me(A,w){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Qe(U,A,w);return}t.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+w)}function Y(A,w){let U=n.get(A);if(A.version>0&&U.__version!==A.version){Z(U,A,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+w)}let ce={[vr]:r.REPEAT,[Gi]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},Xe={[Ht]:r.NEAREST,[Wa]:r.NEAREST_MIPMAP_NEAREST,[yc]:r.NEAREST_MIPMAP_LINEAR,[bn]:r.LINEAR,[Fh]:r.LINEAR_MIPMAP_NEAREST,[Rr]:r.LINEAR_MIPMAP_LINEAR},be={[ly]:r.NEVER,[dm]:r.ALWAYS,[cy]:r.LESS,[hm]:r.LEQUAL,[uy]:r.EQUAL,[fm]:r.GEQUAL,[hy]:r.GREATER,[fy]:r.NOTEQUAL};function ze(A,w){let U=w.magFilter,ne=w.minFilter;if(w.type===hi&&w.format!==Sr&&w.format!==Cr&&e.has("OES_texture_float_linear")===!1&&((U!==Ht||ne!==Ht&&ne!==Wa)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Ht,ne=ne!==Ht&&ne!==bn&&w.mipmaps.length>0?Wa:Ht),r.texParameteri(A,r.TEXTURE_WRAP_S,ce[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,ce[w.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,ce[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,Xe[U]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,Xe[ne]),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ht||w.minFilter!==yc&&w.minFilter!==Rr||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(A,w){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",D),C(w));let ne=w.source,j=d.get(ne);j===void 0&&(j={},d.set(ne,j));let he=$(w);if(he!==A.__cacheKey){j[he]===void 0&&(j[he]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,U=!0),j[he].usedTimes++;let ae=j[A.__cacheKey];ae!==void 0&&(j[A.__cacheKey].usedTimes--,ae.usedTimes===0&&k(w)),A.__cacheKey=he,A.__webglTexture=j[he].texture}return U}function Ee(A,w,U){return Math.floor(Math.floor(A/U)/w)}function nt(A,w,U,ne){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,U,ne,w.data);else{he.sort((ye,L)=>ye.start-L.start);let ae=0;for(let ye=1;ye<he.length;ye++){let L=he[ae],ee=he[ye],le=L.start+L.count,me=Ee(ee.start,w.width,4),Se=Ee(L.start,w.width,4);ee.start<=le+1&&me===Se&&Ee(ee.start+ee.count-1,w.width,4)===me?L.count=Math.max(L.count,ee.start+ee.count-L.start):(++ae,he[ae]=ee)}he.length=ae+1;let H=t.getParameter(r.UNPACK_ROW_LENGTH),G=t.getParameter(r.UNPACK_SKIP_PIXELS),re=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let ye=0,L=he.length;ye<L;ye++){let ee=he[ye],le=Math.floor(ee.start/4),me=Math.ceil(ee.count/4),Se=le%w.width,oe=Math.floor(le/w.width),ge=me,ie=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(r.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(r.TEXTURE_2D,0,Se,oe,ge,ie,U,ne,w.data)}A.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,H),t.pixelStorei(r.UNPACK_SKIP_PIXELS,G),t.pixelStorei(r.UNPACK_SKIP_ROWS,re)}}function Qe(A,w,U){let ne=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=r.TEXTURE_3D);let j=De(A,w),he=w.source;t.bindTexture(ne,A.__webglTexture,r.TEXTURE0+U);let ae=n.get(he);if(he.version!==ae.__version||j===!0){if(t.activeTexture(r.TEXTURE0+U),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ie=ut.getPrimaries(ut.workingColorSpace),fe=w.colorSpace===os?null:ut.getPrimaries(w.colorSpace),pe=w.colorSpace===os||ie===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let G=y(w.image,!1,i.maxTextureSize);G=B(w,G);let re=s.convert(w.format,w.colorSpace),ye=s.convert(w.type),L=S(w.internalFormat,re,ye,w.normalized,w.colorSpace,w.isVideoTexture);ze(ne,w);let ee,le=w.mipmaps,me=w.isVideoTexture!==!0,Se=ae.__version===void 0||j===!0,oe=he.dataReady,ge=b(w,G);if(w.isDepthTexture)L=x(w.format===Cr,w.type),Se&&(me?t.texStorage2D(r.TEXTURE_2D,1,L,G.width,G.height):t.texImage2D(r.TEXTURE_2D,0,L,G.width,G.height,0,re,ye,null));else if(w.isDataTexture)if(le.length>0){me&&Se&&t.texStorage2D(r.TEXTURE_2D,ge,L,le[0].width,le[0].height);for(let ie=0,fe=le.length;ie<fe;ie++)ee=le[ie],me?oe&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,ee.width,ee.height,re,ye,ee.data):t.texImage2D(r.TEXTURE_2D,ie,L,ee.width,ee.height,0,re,ye,ee.data);w.generateMipmaps=!1}else me?(Se&&t.texStorage2D(r.TEXTURE_2D,ge,L,G.width,G.height),oe&&nt(w,G,re,ye)):t.texImage2D(r.TEXTURE_2D,0,L,G.width,G.height,0,re,ye,G.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ge,L,le[0].width,le[0].height,G.depth);for(let ie=0,fe=le.length;ie<fe;ie++)if(ee=le[ie],w.format!==Yi)if(re!==null)if(me){if(oe)if(w.layerUpdates.size>0){let pe=Mm(ee.width,ee.height,w.format,w.type);for(let se of w.layerUpdates){let Te=ee.data.subarray(se*pe/ee.data.BYTES_PER_ELEMENT,(se+1)*pe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,se,ee.width,ee.height,1,re,Te)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,ee.width,ee.height,G.depth,re,ee.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ie,L,ee.width,ee.height,G.depth,0,ee.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,ee.width,ee.height,G.depth,re,ye,ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ie,L,ee.width,ee.height,G.depth,0,re,ye,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(r.TEXTURE_2D,ge,L,le[0].width,le[0].height);for(let ie=0,fe=le.length;ie<fe;ie++)ee=le[ie],w.format!==Yi?re!==null?me?oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ie,0,0,ee.width,ee.height,re,ee.data):t.compressedTexImage2D(r.TEXTURE_2D,ie,L,ee.width,ee.height,0,ee.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?oe&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,ee.width,ee.height,re,ye,ee.data):t.texImage2D(r.TEXTURE_2D,ie,L,ee.width,ee.height,0,re,ye,ee.data)}else if(w.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ge,L,G.width,G.height,G.depth),oe)if(w.layerUpdates.size>0){let ie=Mm(G.width,G.height,w.format,w.type);for(let fe of w.layerUpdates){let pe=G.data.subarray(fe*ie/G.data.BYTES_PER_ELEMENT,(fe+1)*ie/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,fe,G.width,G.height,1,re,ye,pe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,re,ye,G.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,G.width,G.height,G.depth,0,re,ye,G.data);else if(w.isData3DTexture)me?(Se&&t.texStorage3D(r.TEXTURE_3D,ge,L,G.width,G.height,G.depth),oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,re,ye,G.data)):t.texImage3D(r.TEXTURE_3D,0,L,G.width,G.height,G.depth,0,re,ye,G.data);else if(w.isFramebufferTexture){if(Se)if(me)t.texStorage2D(r.TEXTURE_2D,ge,L,G.width,G.height);else{let ie=G.width,fe=G.height;for(let pe=0;pe<ge;pe++)t.texImage2D(r.TEXTURE_2D,pe,L,ie,fe,0,re,ye,null),ie>>=1,fe>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ie=r.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==ie){ie.appendChild(G),h.add(w),ie.onpaint=Te=>{let at=Te.changedElements;for(let $e of h)at.includes($e.image)&&($e.needsUpdate=!0)},ie.requestPaint();return}let fe;try{fe=ie.getElementImageDefaultSize(G)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;ie.requestPaint();return}let pe=Math.ceil(fe.width),se=Math.ceil(fe.height);if(pe===0||se===0)return;(Se||A.__width!==pe||A.__height!==se)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,pe,se,0,r.RGBA,r.UNSIGNED_BYTE,null),A.__width=pe,A.__height=se),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,G,{width:pe,height:se}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(le.length>0){if(me&&Se){let ie=ue(le[0]);t.texStorage2D(r.TEXTURE_2D,ge,L,ie.width,ie.height)}for(let ie=0,fe=le.length;ie<fe;ie++)ee=le[ie],me?oe&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,re,ye,ee):t.texImage2D(r.TEXTURE_2D,ie,L,re,ye,ee);w.generateMipmaps=!1}else if(me){if(Se){let ie=ue(G);t.texStorage2D(r.TEXTURE_2D,ge,L,ie.width,ie.height)}oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,re,ye,G)}else t.texImage2D(r.TEXTURE_2D,0,L,re,ye,G);T(w)&&w.mipmapsAutoUpdate===!0&&v(ne),ae.__version=he.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Z(A,w,U){if(w.image.length!==6)return;let ne=De(A,w),j=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+U);let he=n.get(j);if(j.version!==he.__version||ne===!0){t.activeTexture(r.TEXTURE0+U);let ae=ut.getPrimaries(ut.workingColorSpace),H=w.colorSpace===os?null:ut.getPrimaries(w.colorSpace),G=w.colorSpace===os||ae===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let re=w.isCompressedTexture||w.image[0].isCompressedTexture,ye=w.image[0]&&w.image[0].isDataTexture,L=[];for(let se=0;se<6;se++)!re&&!ye?L[se]=y(w.image[se],!0,i.maxCubemapSize):L[se]=ye?w.image[se].image:w.image[se],L[se]=B(w,L[se]);let ee=L[0],le=s.convert(w.format,w.colorSpace),me=s.convert(w.type),Se=S(w.internalFormat,le,me,w.normalized,w.colorSpace),oe=w.isVideoTexture!==!0,ge=he.__version===void 0||ne===!0,ie=j.dataReady,fe=b(w,ee);ze(r.TEXTURE_CUBE_MAP,w);let pe;if(w.isDepthTexture){if(Se=x(w.format===Cr,w.type),ge)if(oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Se,ee.width,ee.height);else for(let se=0;se<6;se++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Se,ee.width,ee.height,0,le,me,null)}else if(re){oe&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Se,ee.width,ee.height);for(let se=0;se<6;se++){pe=L[se].mipmaps;for(let Te=0;Te<pe.length;Te++){let at=pe[Te];w.format!==Yi?le!==null?oe?ie&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,0,0,at.width,at.height,le,at.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,Se,at.width,at.height,0,at.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,0,0,at.width,at.height,le,me,at.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,Se,at.width,at.height,0,le,me,at.data)}}}else{if(pe=w.mipmaps,oe&&ge){pe.length>0&&fe++;let se=ue(L[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Se,se.width,se.height)}for(let se=0;se<6;se++)if(ye){oe?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,L[se].width,L[se].height,le,me,L[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Se,L[se].width,L[se].height,0,le,me,L[se].data);for(let Te=0;Te<pe.length;Te++){let $e=pe[Te].image[se].image;oe?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,0,0,$e.width,$e.height,le,me,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,Se,$e.width,$e.height,0,le,me,$e.data)}}else{oe?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,le,me,L[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Se,le,me,L[se]);for(let Te=0;Te<pe.length;Te++){let at=pe[Te];oe?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,0,0,le,me,at.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,Se,le,me,at.image[se])}}}T(w)&&w.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),he.__version=j.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Ye(A,w,U,ne,j,he){let ae=s.convert(U.format,U.colorSpace),H=s.convert(U.type),G=S(U.internalFormat,ae,H,U.normalized,U.colorSpace),re=n.get(w),ye=n.get(U);if(ye.__renderTarget=w,!re.__hasExternalTextures){let L=Math.max(1,w.width>>he),ee=Math.max(1,w.height>>he);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?t.texImage3D(j,he,G,L,ee,w.depth,0,ae,H,null):t.texImage2D(j,he,G,L,ee,0,ae,H,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),xe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ne,j,ye.__webglTexture,0,qe(w)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ne,j,ye.__webglTexture,he),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Le(A,w,U){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer){let ne=w.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,he=x(w.stencilBuffer,j),ae=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe(w),he,w.width,w.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe(w),he,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,he,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,A)}else{let ne=w.textures;for(let j=0;j<ne.length;j++){let he=ne[j],ae=s.convert(he.format,he.colorSpace),H=s.convert(he.type),G=S(he.internalFormat,ae,H,he.normalized,he.colorSpace);xe(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe(w),G,w.width,w.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe(w),G,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,G,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function rt(A,w,U){let ne=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let he=ne?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||he.width!==w.width||he.height!==w.height)&&(he.width=w.width,he.height=w.height,w.depthTexture.needsUpdate=!0),ne?Y(w.depthTexture,0):_e(w.depthTexture,0);let ae=j.__webglTexture,H=qe(w),G=ne?r.TEXTURE_CUBE_MAP_POSITIVE_X+U:r.TEXTURE_2D,re=w.depthTexture.format===Cr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Sr)xe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,G,ae,0,H):r.framebufferTexture2D(r.FRAMEBUFFER,re,G,ae,0);else if(w.depthTexture.format===Cr)xe(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,G,ae,0,H):r.framebufferTexture2D(r.FRAMEBUFFER,re,G,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(A){let w=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let ne=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=ne}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(U)for(let ne=0;ne<6;ne++)rt(w.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?rt(w.__webglFramebuffer[0],A,0):rt(w.__webglFramebuffer,A,0);else if(U){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=r.createRenderbuffer(),Le(w.__webglDepthbuffer[ne],A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[ne];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Le(w.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,he)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(A,w,U){let ne=n.get(A);w!==void 0&&Ye(ne.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&Ve(A)}function Lt(A){let w=A.texture,U=n.get(A),ne=n.get(w);A.addEventListener("dispose",I),C(A);let j=A.textures,he=A.isWebGLCubeRenderTarget===!0,ae=j.length>1;if(ae||(ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture()),ne.__version=w.version,o.memory.textures++),he){U.__webglFramebuffer=[];for(let H=0;H<6;H++)if(w.mipmaps.length>0){U.__webglFramebuffer[H]=[];for(let G=0;G<w.mipmaps.length;G++)U.__webglFramebuffer[H][G]=r.createFramebuffer()}else U.__webglFramebuffer[H]=r.createFramebuffer()}else{if(w.mipmaps.length>0){U.__webglFramebuffer=[];for(let H=0;H<w.mipmaps.length;H++)U.__webglFramebuffer[H]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(ae)for(let H=0,G=j.length;H<G;H++){let re=n.get(j[H]);re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&xe(A)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let H=0;H<j.length;H++){let G=j[H];U.__webglColorRenderbuffer[H]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[H]);let re=s.convert(G.format,G.colorSpace),ye=s.convert(G.type),L=S(G.internalFormat,re,ye,G.normalized,G.colorSpace,A.isXRRenderTarget===!0),ee=qe(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,L,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,U.__webglColorRenderbuffer[H])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),Le(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture),ze(r.TEXTURE_CUBE_MAP,w);for(let H=0;H<6;H++)if(w.mipmaps.length>0)for(let G=0;G<w.mipmaps.length;G++)Ye(U.__webglFramebuffer[H][G],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+H,G);else Ye(U.__webglFramebuffer[H],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);T(w)?v(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let H=0,G=j.length;H<G;H++){let re=j[H],ye=n.get(re),L=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,ye.__webglTexture),ze(L,re),Ye(U.__webglFramebuffer,A,re,r.COLOR_ATTACHMENT0+H,L,0),T(re)&&v(L)}t.unbindTexture()}else{let H=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(H=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(H,ne.__webglTexture),ze(H,w),w.mipmaps.length>0)for(let G=0;G<w.mipmaps.length;G++)Ye(U.__webglFramebuffer[G],A,w,r.COLOR_ATTACHMENT0,H,G);else Ye(U.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,H,0);T(w)?v(H):w.mipmaps.length>0&&r.texParameteri(H,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ve(A)}function z(A){let w=A.textures;for(let U=0,ne=w.length;U<ne;U++){let j=w[U];if(T(j)&&j.mipmapsAutoUpdate===!0){let he=M(A),ae=n.get(j).__webglTexture;t.bindTexture(he,ae),v(he),t.unbindTexture()}}}let mt=[];function it(A){if(A.samples>0){if(xe(A)===!1){let w=A.textures,U=A.width,ne=A.height,j=r.COLOR_BUFFER_BIT,he=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=n.get(A),H=w.length>1;if(H)for(let re=0;re<w.length;re++)t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let re=0;re<w.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),H){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ae.__webglColorRenderbuffer[re]);let ye=n.get(w[re]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ye,0)}r.blitFramebuffer(0,0,U,ne,0,0,U,ne,j,r.NEAREST),l===!0&&(mt.length=0,mt.push(r.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&mt.push(he),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),H)for(let re=0;re<w.length;re++){t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,ae.__webglColorRenderbuffer[re]);let ye=n.get(w[re]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,ye,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function qe(A){return Math.min(i.maxSamples,A.samples)}function xe(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(A){let w=o.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function B(A,w){let U=A.colorSpace,ne=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==li&&U!==os&&(ut.getTransfer(U)===Rt?(ne!==Yi||j!==Si)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",U)),w}function ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=P,this.getTextureUnits=de,this.setTextureUnits=ve,this.setTexture2D=_e,this.setTexture2DArray=we,this.setTexture3D=Me,this.setTextureCube=Y,this.rebindTextures=Mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=xe,this.dispose=V}function JA(r,e){function t(n,i=os){let s,o=ut.getTransfer(i);if(n===Si)return r.UNSIGNED_BYTE;if(n===Uh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===om)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===am)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===rm)return r.BYTE;if(n===sm)return r.SHORT;if(n===Xa)return r.UNSIGNED_SHORT;if(n===Oh)return r.INT;if(n===or)return r.UNSIGNED_INT;if(n===hi)return r.FLOAT;if(n===ar)return r.HALF_FLOAT;if(n===lm)return r.ALPHA;if(n===cm)return r.RGB;if(n===Yi)return r.RGBA;if(n===Sr)return r.DEPTH_COMPONENT;if(n===Cr)return r.DEPTH_STENCIL;if(n===kh)return r.RED;if(n===zh)return r.RED_INTEGER;if(n===Fs)return r.RG;if(n===Hh)return r.RG_INTEGER;if(n===Vh)return r.RGBA_INTEGER;if(n===vc||n===Sc||n===Mc||n===bc)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===vc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===vc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gh||n===Wh||n===Xh||n===qh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Gh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qh||n===Yh||n===Kh||n===$h||n===Zh||n===wc||n===Jh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qh||n===Yh)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Kh)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===$h)return s.COMPRESSED_R11_EAC;if(n===Zh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===wc)return s.COMPRESSED_RG11_EAC;if(n===Jh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jh||n===ef||n===tf||n===nf||n===rf||n===sf||n===of||n===af||n===lf||n===cf||n===uf||n===hf||n===ff||n===df)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jh)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ef)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===of)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===af)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hf)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ff)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===df)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pf||n===mf||n===gf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pf)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===xf||n===Tc||n===yf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_f)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ao?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var jA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Um=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wr({vertexShader:jA,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bm=class extends Mr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new Um,m={},y=t.getContextAttributes(),T=null,v=null,M=[],S=[],x=new Ze,b=null,C=null,R=new Mn;R.viewport=new vt;let D=new Mn;D.viewport=new vt;let I=[R,D],N=new Dh,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _e=M[$];return _e===void 0&&(_e=new Aa,M[$]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function($){let _e=M[$];return _e===void 0&&(_e=new Aa,M[$]=_e),_e.getGripSpace()},this.getHand=function($){let _e=M[$];return _e===void 0&&(_e=new Aa,M[$]=_e),_e.getHandSpace()};function Q($){let _e=S.indexOf($.inputSource);if(_e===-1)return;let we=M[_e];we!==void 0&&(we.update($.inputSource,$.frame,c||o),we.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",J);for(let $=0;$<M.length;$++){let _e=S[$];_e!==null&&(S[$]=null,M[$].disconnect(_e))}F=null,V=null,p.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(T),d=null,f=null,h=null,i=null,v=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",k),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Me=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Cr:Sr,Me=y.stencil?Ao:or);let ce={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ce),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ci(f.textureWidth,f.textureHeight,{format:Yi,type:Si,depthTexture:new Jr(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ci(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J($){for(let _e=0;_e<$.removed.length;_e++){let we=$.removed[_e],Me=S.indexOf(we);Me>=0&&(S[Me]=null,M[Me].disconnect(we))}for(let _e=0;_e<$.added.length;_e++){let we=$.added[_e],Me=S.indexOf(we);if(Me===-1){for(let ce=0;ce<M.length;ce++)if(ce>=S.length){S.push(we),Me=ce;break}else if(S[ce]===null){S[ce]=we,Me=ce;break}if(Me===-1)break}let Y=M[Me];Y&&Y.connect(we)}}function q($,_e){_e===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_e.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let _e=$.near,we=$.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(we=p.depthFar)),N.near=D.near=R.near=_e,N.far=D.far=R.far=we,(F!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,V=N.far),N.layers.mask=$.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Me=$.parent,Y=N.cameras;q(N,Me);for(let ce=0;ce<Y.length;ce++)q(Y[ce],Me);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),P($,N,Me)};function P($,_e,we){we===null?$.matrix.copy(_e.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(_e.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_e.projectionMatrix),$.projectionMatrixInverse.copy(_e.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=yo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function($){return m[$]};let de=null;function ve($,_e){if(u=_e.getViewerPose(c||o),g=_e,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Me=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let be=0;be<we.length;be++){let ze=we[be],De=null;if(d!==null)De=d.getViewport(ze);else{let nt=h.getViewSubImage(f,ze);De=nt.viewport,be===0&&(e.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(v))}let Ee=I[be];Ee===void 0&&(Ee=new Mn,Ee.layers.enable(be),Ee.viewport=new vt,I[be]=Ee),Ee.matrix.fromArray(ze.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ze.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(De.x,De.y,De.width,De.height),be===0&&(N.matrix.copy(Ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(Ee)}let Y=i.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let be=h.getDepthInformation(we[0]);be&&be.isValid&&be.texture&&p.init(be,i.renderState)}if(Y&&Y.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let be=0;be<we.length;be++){let ze=we[be].camera;if(ze){let De=m[ze];De||(De=new oc,m[ze]=De);let Ee=h.getCameraImage(ze);De.sourceTexture=Ee}}}}for(let we=0;we<M.length;we++){let Me=S[we],Y=M[we];Me!==null&&Y!==void 0&&Y.update(Me,_e,c||o)}de&&de($,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Ge=new Vy;Ge.setAnimationLoop(ve),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}},t2=new Je,Jy=new je;Jy.set(-1,0,0,0,1,0,0,0,1);function n2(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ym(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,T,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ui&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ui&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),T=y.envMap,v=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jy),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ui&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i2(r,e,t,n){let i={},s={};function o(y,T){let v=T.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,T){let v=i[y.id];v===void 0&&(g(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",p));let M=T.program;n.updateUBOMapping(y,M);let S=e.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let T=r.createBuffer(),v=y.__size,M=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,v,M),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(y){let T=i[y.id],v=y.uniforms,M=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let S=0,x=v.length;S<x;S++){let b=v[S];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)u(b[C],S,C,M);else u(b,S,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,T,v,M){if(f(y,T,v,M)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let R=x[C],D=_(R,!0);h(R,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,y.__data)}}function h(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function f(y,T,v,M){let S=y.value,x=T+"_"+v;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let b=M[x],C=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(C=!0);return C}return d(S,M,x)}function d(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let M=T[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function g(y){let T=y.uniforms,v=0,M=16;for(let x=0,b=T.length;x<b;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,D=C.length;R<D;R++){let I=C[R],N=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(T[x])||Array.isArray(I.value),V=v;for(let k=0,J=N.length;k<J;k++){let q=N[k],P=_(q,F),de=v%M,ve=de%P.boundary,Ge=de+ve;v+=ve,Ge!==0&&M-Ge<P.storage&&(v+=M-Ge),k===0&&(V=v),v+=P.storage}let Q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Q((v-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}let S=v%M;return S>0&&(v+=M-S),y.__size=v,y.__cache={},this}function _(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let T=y.target;T.removeEventListener("dispose",p),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:m}}var r2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ir=null;function s2(){return Ir===null&&(Ir=new Na(r2,16,16,Fs,ar),Ir.name="DFG_LUT",Ir.minFilter=bn,Ir.magFilter=bn,Ir.wrapS=Gi,Ir.wrapT=Gi,Ir.generateMipmaps=!1,Ir.needsUpdate=!0),Ir}var Ef=class{constructor(e={}){let{canvas:t=dy(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Si}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=d,p=new Set([Vh,Hh,zh]),m=new Set([Si,or,Xa,Ao,Uh,Bh]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,x=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,I=null,N=null,F=null,V=null;this._outputColorSpace=qt;let Q=0,k=0,J=null,q=-1,P=null,de=new vt,ve=new vt,Ge=null,$=new Be(0),_e=0,we=t.width,Me=t.height,Y=1,ce=null,Xe=null,be=new vt(0,0,we,Me),ze=new vt(0,0,we,Me),De=!1,Ee=new Ls,nt=new vh,Qe=!1,Z=!1,Ye=new Je,Le=new W,rt=new vt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Lt(){return J===null?Y:1}let z=n;function mt(E,O){return t.getContext(E,O)}let it,qe,xe,xt,B,ue,A,w,U,ne,j,he,ae,H,G,re,ye,L,ee,le,me,Se,oe;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",se,!1),z===null){let O="webgl2";if(z=mt(O,E),z===null)throw mt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(E){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),We("WebGLRenderer: "+E.message),E}function ge(){it=new gE(z),it.init(),me=new JA(z,it),qe=new sE(z,it,e,me),xe=new $A(z,it),qe.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),N=z.createFramebuffer(),F=z.createFramebuffer(),V=z.createFramebuffer(),xt=new yE(z),B=new OA,ue=new ZA(z,it,xe,B,qe,me,xt),A=new mE(R),w=new xb(z),Se=new iE(z,w),U=new _E(z,w,xt,Se),ne=new SE(z,U,w,Se,xt),L=new vE(z,qe,ue),G=new oE(B),j=new FA(R,A,it,qe,Se,G),he=new n2(R,B),ae=new BA,H=new WA(it),ye=new nE(R,A,xe,ne,g,l),re=new KA(R,ne,qe),oe=new i2(z,xt,qe,xe),ee=new rE(z,it,xt),le=new xE(z,it,xt),xt.programs=j.programs,R.capabilities=qe,R.extensions=it,R.properties=B,R.renderLists=ae,R.shadowMap=re,R.state=xe,R.info=xt}_!==Si&&(C=new bE(_,t.width,t.height,a,i,s));let ie=new Bm(R,z);this.xr=ie,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E===void 0||E===Y||(Y=E,this.setSize(we,Me,!1))},this.getSize=function(E){return E.set(we,Me)},this.setSize=function(E,O,te=!0){if(ie.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Me=O,t.width=Math.floor(E*Y),t.height=Math.floor(O*Y),te===!0&&(t.style.width=E+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(we*Y,Me*Y).floor()},this.setDrawingBufferSize=function(E,O,te){we=E,Me=O,Y=te,t.width=Math.floor(E*te),t.height=Math.floor(O*te),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===Si){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(de)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,O,te,X){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,O,te,X),xe.viewport(de.copy(be).multiplyScalar(Lt()).round())},this.getScissor=function(E){return E.copy(ze)},this.setScissor=function(E,O,te,X){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,O,te,X),xe.scissor(ve.copy(ze).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(E){xe.setScissorTest(De=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Xe=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,te=!0){let X=0;if(E){let K=!1;if(J!==null){let Ae=J.texture.format;K=p.has(Ae)}if(K){let Ae=J.texture.type,Fe=m.has(Ae),Re=ye.getClearColor(),Pe=ye.getClearAlpha(),He=Re.r,Ke=Re.g,_t=Re.b;Fe?(y[0]=He,y[1]=Ke,y[2]=_t,y[3]=Pe,z.clearBufferuiv(z.COLOR,0,y)):(T[0]=He,T[1]=Ke,T[2]=_t,T[3]=Pe,z.clearBufferiv(z.COLOR,0,T))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),C!==null&&C.dispose(),ye.dispose(),ae.dispose(),H.dispose(),ue.dispose(),B.dispose(),A.dispose(),ne.dispose(),U.dispose(),Se.dispose(),oe.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Dt),ie.removeEventListener("sessionend",Tt),gn.stop()};function fe(E){E.preventDefault(),$l("WebGLRenderer: Context Lost."),D=!0}function pe(){$l("WebGLRenderer: Context Restored."),D=!1;let E=xt.autoReset,O=re.enabled,te=re.autoUpdate,X=re.needsUpdate,K=re.type;ge(),xt.autoReset=E,re.enabled=O,re.autoUpdate=te,re.needsUpdate=X,re.type=K}function se(E){We("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Te(E){let O=E.target;O.removeEventListener("dispose",Te),at(O)}function at(E){$e(E),B.remove(E)}function $e(E){let O=B.get(E).programs;O!==void 0&&(O.forEach(function(te){j.releaseProgram(te)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,te,X,K,Ae){O===null&&(O=Ve);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Re=Fi(E,O,te,X,K);xe.setMaterial(X,Fe);let Pe=te.index,He=1;if(X.wireframe===!0){if(Pe=U.getWireframeAttribute(te),Pe===void 0)return;He=2}let Ke=te.drawRange,_t=te.attributes.position,Ue=Ke.start*He,ft=(Ke.start+Ke.count)*He;Ae!==null&&(Ue=Math.max(Ue,Ae.start*He),ft=Math.min(ft,(Ae.start+Ae.count)*He)),Pe!==null?(Ue=Math.max(Ue,0),ft=Math.min(ft,Pe.count)):_t!=null&&(Ue=Math.max(Ue,0),ft=Math.min(ft,_t.count));let nn=ft-Ue;if(nn<0||nn===1/0)return;Se.setup(K,X,Re,te,Pe);let kt,Ft=ee;if(Pe!==null&&(kt=w.get(Pe),Ft=le,Ft.setIndex(kt)),K.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*Lt()),Ft.setMode(z.LINES)):Ft.setMode(z.TRIANGLES);else if(K.isLine){let Bn=X.linewidth;Bn===void 0&&(Bn=1),xe.setLineWidth(Bn*Lt()),K.isLineSegments?Ft.setMode(z.LINES):K.isLineLoop?Ft.setMode(z.LINE_LOOP):Ft.setMode(z.LINE_STRIP)}else K.isPoints?Ft.setMode(z.POINTS):K.isSprite&&Ft.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Bn=K._multiDrawStarts,Oe=K._multiDrawCounts,Jn=K._multiDrawCount,bt=Pe?w.get(Pe).bytesPerElement:1,Gs=B.get(X).currentProgram.getUniforms();for(let kn=0;kn<Jn;kn++)Gs.setValue(z,"_gl_DrawID",kn),Ft.render(Bn[kn]/bt,Oe[kn])}else if(K.isInstancedMesh)Ft.renderInstances(Ue,nn,K.count);else if(te.isInstancedBufferGeometry){let Bn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Oe=Math.min(te.instanceCount,Bn);Ft.renderInstances(Ue,nn,Oe)}else Ft.render(Ue,nn)};function Gt(E,O,te,X){I!==null&&E.isNodeMaterial&&I.setObject(X,E),Qe===!0&&G.setState(E,te,!1),E.transparent===!0&&E.side===$n&&E.forceSinglePass===!1?(E.side=ui,E.needsUpdate=!0,bi(E,O,X),E.side=Qi,E.needsUpdate=!0,bi(E,O,X),E.side=$n):bi(E,O,X)}this.compile=function(E,O,te=null){te===null&&(te=E),I!==null&&I.renderStart(E,O,te),S=H.get(te),S.init(O),b.push(S),te.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),E!==te&&E.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Z=this.localClippingEnabled,Qe=G.init(this.clippingPlanes,Z),Qe===!0&&G.setGlobalState(this.clippingPlanes,O),I!==null&&re.render(S.state.shadowsArray,te,O);let X=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ae=K.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){let Re=Ae[Fe];Gt(Re,te,O,K),X.add(Re)}else Gt(Ae,te,O,K),X.add(Ae)}),S=b.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(E,O,te=null){let X=this.compile(E,O,te);return new Promise(K=>{function Ae(){if(X.forEach(function(Fe){let Pe=B.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Fe)}),X.size===0){K(E);return}setTimeout(Ae,10)}it.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let cn=null;function Wt(E){cn&&cn(E)}function Dt(){gn.stop()}function Tt(){gn.start()}let gn=new Vy;gn.setAnimationLoop(Wt),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(E){cn=E,ie.setAnimationLoop(E),E===null?gn.stop():gn.start()},ie.addEventListener("sessionstart",Dt),ie.addEventListener("sessionend",Tt),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,O);let te=ie.enabled===!0&&ie.isPresenting===!0,X=C!==null&&(J===null||te)&&C.begin(R,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,J),S=H.get(E,b.length),S.init(O),S.state.textureUnits=ue.getTextureUnits(),b.push(S),Ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?nt.setFromArrayCamera(O):Ee.setFromProjectionMatrix(Ye,Wi,O.reversedDepth),Z=this.localClippingEnabled,Qe=G.init(this.clippingPlanes,Z),M=ae.get(E,x.length),M.init(),x.push(M),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Nt(Fe,O,-1/0,R.sortObjects)}Nt(E,O,0,R.sortObjects),M.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(ce,Xe),Mt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Mt&&ye.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&G.beginShadows();let K=S.state.shadowsArray;if(re.render(K,E,O),Qe===!0&&G.endShadows(),(X&&C.hasRenderPass())===!1){let Fe=M.opaque,Re=M.transmissive;if(S.setupLights(),O.isArrayCamera){let Pe=O.cameras;if(Re.length>0)for(let He=0,Ke=Pe.length;He<Ke;He++){let _t=Pe[He];Mi(Fe,Re,E,_t)}Mt&&ye.render(E);for(let He=0,Ke=Pe.length;He<Ke;He++){let _t=Pe[He];Un(M,E,_t,_t.viewport)}}else Re.length>0&&Mi(Fe,Re,E,O),Mt&&ye.render(E),Un(M,E,O)}J!==null&&k===0&&(ue.updateMultisampleRenderTarget(J),ue.updateRenderTargetMipmap(J)),X&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),Se.resetDefaultState(),q=-1,P=null,b.pop(),b.length>0?(S=b[b.length-1],ue.setTextureUnits(S.state.textureUnits),Qe===!0&&G.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,I!==null&&I.renderEnd()};function Nt(E,O,te,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Fe=O.isArrayCamera?nt:Ee;if(!E.frustumCulled||E.intersectsFrustum(Fe)){X&&rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let Re=ne.update(E),Pe=E.material;Pe.visible&&M.push(E,Re,Pe,te,rt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Fe=O.isArrayCamera?nt:Ee;if(!E.frustumCulled||E.intersectsFrustum(Fe)){let Re=ne.update(E),Pe=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),rt.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),rt.copy(Re.boundingSphere.center)),rt.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(Pe)){let He=Re.groups;for(let Ke=0,_t=He.length;Ke<_t;Ke++){let Ue=He[Ke],ft=Pe[Ue.materialIndex];ft&&ft.visible&&M.push(E,Re,ft,te,rt.z,Ue,O)}}else Pe.visible&&M.push(E,Re,Pe,te,rt.z,null,O)}}}let Ae=E.children;for(let Fe=0,Re=Ae.length;Fe<Re;Fe++)Nt(Ae[Fe],O,te,X)}function Un(E,O,te,X){let{opaque:K,transmissive:Ae,transparent:Fe}=E;S.setupLightsView(te),Qe===!0&&G.setGlobalState(R.clippingPlanes,te),X&&xe.viewport(de.copy(X)),K.length>0&&en(K,O,te),Ae.length>0&&en(Ae,O,te),Fe.length>0&&en(Fe,O,te),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Mi(E,O,te,X){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ue=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new ci(1,1,{generateMipmaps:!0,type:Ue?ar:Si,minFilter:Rr,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[X.id],Fe=X.viewport||de;Ae.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Pe=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor($),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),Mt&&ye.render(te);let Ke=R.toneMapping;R.toneMapping=Ar;let _t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Qe===!0&&G.setGlobalState(R.clippingPlanes,X),en(E,te,X),ue.updateMultisampleRenderTarget(Ae),ue.updateRenderTargetMipmap(Ae),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ft=0,nn=O.length;ft<nn;ft++){let kt=O[ft],{object:Ft,geometry:Bn,material:Oe,group:Jn}=kt;if(Oe.side===$n&&Ft.layers.test(X.layers)){let bt=Oe.side;Oe.side=ui,Oe.needsUpdate=!0,un(Ft,te,X,Bn,Oe,Jn),Oe.side=bt,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(ue.updateMultisampleRenderTarget(Ae),ue.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Re,Pe,He),R.setClearColor($,_e),_t!==void 0&&(X.viewport=_t),R.toneMapping=Ke}function en(E,O,te){let X=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Ae=E.length;K<Ae;K++){let Fe=E[K],{object:Re,geometry:Pe,group:He}=Fe,Ke=Fe.material;Ke.allowOverride===!0&&X!==null&&(Ke=X),Re.layers.test(te.layers)&&un(Re,O,te,Pe,Ke,He)}}function un(E,O,te,X,K,Ae){I!==null&&K.isNodeMaterial&&I.setObject(E,K),E.onBeforeRender(R,O,te,X,K,Ae),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,O,te,X,E,Ae),K.transparent===!0&&K.side===$n&&K.forceSinglePass===!1?(K.side=ui,K.needsUpdate=!0,R.renderBufferDirect(te,O,X,K,E,Ae),K.side=Qi,K.needsUpdate=!0,R.renderBufferDirect(te,O,X,K,E,Ae),K.side=$n):R.renderBufferDirect(te,O,X,K,E,Ae),E.onAfterRender(R,O,te,X,K,Ae)}function _n(E){let O=0;for(let te of E)te.texture!==null&&O++;return O}function bi(E,O,te){O.isScene!==!0&&(O=Ve);let X=B.get(E),K=S.state.lights,Ae=S.state.shadowsArray,Fe=K.state.version,Re=j.getParameters(E,K.state,Ae,O,te,S.state.lightProbeGridArray),Pe=j.getProgramCacheKey(Re),He=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=A.get(E.envMap||X.environment,Ke),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Te),He=new Map,X.programs=He,X.programVariants=new Map);let _t=He.get(Pe);if(_t!==void 0){if(X.currentProgram===_t&&X.lightsStateVersion===Fe)return tn(E,Re),_t}else Re.uniforms=j.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,te,Re),E.onBeforeCompile(Re,R),_t=j.acquireProgram(Re,Pe),He.set(Pe,_t),X.uniforms=Re.uniforms;let Ue=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=G.uniform),tn(E,Re),X.needsLights=Hc(E),X.lightsStateVersion=Fe,X.needsLights&&(Ue.ambientLightColor.value=K.state.ambient,Ue.sunLights.value=K.state.sun,Ue.sunLightShadows.value=K.state.sunShadow,Ue.directionalLights.value=K.state.directional,Ue.directionalLightShadows.value=K.state.directionalShadow,Ue.spotLights.value=K.state.spot,Ue.spotLightShadows.value=K.state.spotShadow,Ue.rectAreaLights.value=K.state.rectArea,Ue.ltc_1.value=K.state.rectAreaLTC1,Ue.ltc_2.value=K.state.rectAreaLTC2,Ue.pointLights.value=K.state.point,Ue.pointLightShadows.value=K.state.pointShadow,Ue.hemisphereLights.value=K.state.hemi,Ue.sunShadowMatrix.value=K.state.sunShadowMatrix,Ue.sunShadowCascade.value=K.state.sunShadowCascade,Ue.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ue.spotLightMatrix.value=K.state.spotLightMatrix,Ue.spotLightMap.value=K.state.spotLightMap,Ue.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=_n(S.state.lightProbeGridArray),X.currentProgram=_t,X.uniformsList=null,_t}function Uo(E,O,te,X,K){let Ae=B.get(E),Fe=Ae.currentProgram.id+","+X+","+K,Re=Ae.programVariants.get(Fe);return Re===void 0?(Re=bi(E,O,te),Ae.programVariants.set(Fe,Re)):(Ae.currentProgram=Re,Ae.uniformsList=null,Ae.outputColorSpace=X,Ae.toneMapping=K),Re}function xn(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ya.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function tn(E,O){let te=B.get(E);te.outputColorSpace=O.outputColorSpace,te.batching=O.batching,te.batchingColor=O.batchingColor,te.instancing=O.instancing,te.instancingColor=O.instancingColor,te.instancingMorph=O.instancingMorph,te.skinning=O.skinning,te.morphTargets=O.morphTargets,te.morphNormals=O.morphNormals,te.morphColors=O.morphColors,te.morphTargetsCount=O.morphTargetsCount,te.numClippingPlanes=O.numClippingPlanes,te.numIntersection=O.numClipIntersection,te.vertexAlphas=O.vertexAlphas,te.vertexTangents=O.vertexTangents,te.toneMapping=O.toneMapping}function Fi(E,O,te,X,K){O.isScene!==!0&&(O=Ve),ue.resetTextureUnits();let Ae=O.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Re=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ut.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,He=A.get(X.envMap||Fe,Pe),Ke=X.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,_t=!!te.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,nn=!!te.morphAttributes.color,kt=Ar;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(kt=R.toneMapping);let Ft=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Bn=Ft!==void 0?Ft.length:0,Oe=B.get(X),Jn=S.state.lights;if(Qe===!0&&(Z===!0||E!==P)){let Vt=E===P&&X.id===q;G.setState(X,E,Vt)}let bt=!1,Gs=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Jn.state.version||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==He||X.fog===!0&&Oe.fog!==Ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==G.numPlanes||Oe.numIntersection!==G.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==_t||Oe.morphTargets!==Ue||Oe.morphNormals!==ft||Oe.morphColors!==nn||Oe.morphTargetsCount!==Bn||Oe.numLightProbeGrids!==_n(S.state.lightProbeGridArray)?bt=!0:(Oe.outputColorSpace!==Re||Oe.toneMapping!==kt)&&(Gs=!0):(bt=!0,Oe.__version=X.version);let kn=Oe.currentProgram;(bt===!0||Gs===!0)&&(kn=Gs===!0?Uo(X,O,K,Re,kt):bi(X,O,K),I&&X.isNodeMaterial&&I.onUpdateProgram(X,kn,Oe));let Vc=!1,us=!1,Ws=!1,St=kn.getUniforms(),An=Oe.uniforms;if(xe.useProgram(kn.program)&&(Vc=!0,us=!0,Ws=!0),X.id!==q&&(q=X.id,us=!0),Vc||P!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",E.projectionMatrix),St.setValue(z,"viewMatrix",E.matrixWorldInverse);let yn=St.map.cameraPosition;yn!==void 0&&yn.setValue(z,Le.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&St.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,us=!0,Ws=!0)}if(Oe.needsLights&&(Jn.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",Jn.state.sunShadowMap,ue),Jn.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",Jn.state.directionalShadowMap,ue),Jn.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",Jn.state.spotShadowMap,ue),Jn.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",Jn.state.pointShadowMap,ue)),K.isSkinnedMesh){St.setOptional(z,K,"bindMatrix"),St.setOptional(z,K,"bindMatrixInverse");let Vt=K.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(z,"boneTexture",Vt.boneTexture,ue))}K.isBatchedMesh&&(St.setOptional(z,K,"batchingTexture"),St.setValue(z,"batchingTexture",K._matricesTexture,ue),St.setOptional(z,K,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",K._indirectTexture,ue),St.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",K._colorsTexture,ue));let $i=te.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&L.update(K,te,kn),(us||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,St.setValue(z,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=s2()),us){if(St.setValue(z,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&il(An,Ws),Ae&&X.fog===!0&&he.refreshFogUniforms(An,Ae),he.refreshMaterialUniforms(An,X,Y,Me,S.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Vt=v,yn=0;for(let lr of S.state.lightProbeGridArray)lr.texture!==null&&(Vt.textures[yn]=lr.texture,Vt.min[yn]=lr.boundingBox.min,Vt.max[yn]=lr.boundingBox.max,Vt.resolution[yn]=lr.resolution,Vt.intensity[yn]=lr.intensity,yn++);for(let lr in Vt)Vt[lr].length=yn;An.probesSH.value=Vt.textures,An.probesMin.value=Vt.min,An.probesMax.value=Vt.max,An.probesResolution.value=Vt.resolution,An.probesIntensity.value=Vt.intensity}Ya.upload(z,xn(Oe),An,ue)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ya.upload(z,xn(Oe),An,ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&St.setValue(z,"center",K.center),St.setValue(z,"modelViewMatrix",K.modelViewMatrix),St.setValue(z,"normalMatrix",K.normalMatrix),St.setValue(z,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Vt=X.uniformsGroups;for(let yn=0,lr=Vt.length;yn<lr;yn++){let Ig=Vt[yn];oe.update(Ig,kn),oe.bind(Ig,kn)}}return kn}function il(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Hc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,O,te){let X=B.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),B.get(E.texture).__webglTexture=O,B.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:te,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let te=B.get(E);te.__webglFramebuffer=O,te.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,te=0){J=E,Q=O,k=te;let X=null,K=!1,Ae=!1;if(E){let Re=B.get(E);if(Re.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,Re.__webglFramebuffer),de.copy(E.viewport),ve.copy(E.scissor),Ge=E.scissorTest,xe.viewport(de),xe.scissor(ve),xe.setScissorTest(Ge),q=-1;return}else if(Re.__webglFramebuffer===void 0)ue.setupRenderTarget(E);else if(Re.__hasExternalTextures)ue.rebindTextures(E,B.get(E.texture).__webglTexture,B.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ke=E.depthTexture;if(Re.__boundDepthTexture!==Ke){if(Ke!==null&&B.has(Ke)&&(E.width!==Ke.image.width||E.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);let He=B.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[O])?X=He[O][te]:X=He[O],K=!0):E.samples>0&&ue.useMultisampledRTT(E)===!1?X=B.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[te]:X=He,de.copy(E.viewport),ve.copy(E.scissor),Ge=E.scissorTest}else de.copy(be).multiplyScalar(Y).round(),ve.copy(ze).multiplyScalar(Y).round(),Ge=De;if(te!==0&&(X=N),xe.bindFramebuffer(z.FRAMEBUFFER,X)&&xe.drawBuffers(E,X),xe.viewport(de),xe.scissor(ve),xe.setScissorTest(Ge),K){let Re=B.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,te)}else if(Ae){let Re=O;for(let Pe=0;Pe<E.textures.length;Pe++){let He=B.get(E.textures[Pe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pe,He.__webglTexture,te,Re)}}else if(E!==null&&te!==0){let Re=B.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,te)}q=-1};function cs(E){let O=B.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=qe.textureFormatReadable(E.format),O.__typeReadable=qe.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,te,X,K,Ae,Fe,Re=0){if(!(E&&E.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let He=xe.getBoundFramebuffer(z.READ_FRAMEBUFFER);xe.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);try{let Ke=E.textures[Re],_t=Ke.format,Ue=Ke.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Re);let ft=cs(Ke);if(ft.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&te>=0&&te<=E.height-K&&z.readPixels(O,te,X,K,me.convert(_t),me.convert(Ue),Ae)}finally{xe.bindFramebuffer(z.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,O,te,X,K,Ae,Fe,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(O>=0&&O<=E.width-X&&te>=0&&te<=E.height-K){let He=xe.getBoundFramebuffer(z.READ_FRAMEBUFFER);xe.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);let Ke=E.textures[Re],_t=Ke.format,Ue=Ke.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Re);let ft=cs(Ke);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nn),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(O,te,X,K,me.convert(_t),me.convert(Ue),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(z.READ_FRAMEBUFFER,He);let kt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await my(z,kt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(nn),z.deleteSync(kt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,te=0){let X=Math.pow(2,-te),K=Math.floor(E.image.width*X),Ae=Math.floor(E.image.height*X),Fe=O!==null?O.x:0,Re=O!==null?O.y:0;ue.setTexture2D(E,0),xe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,te,0,0,Fe,Re,K,Ae),xe.unbindTexture()},this.copyTextureToTexture=function(E,O,te=null,X=null,K=0,Ae=0){let Fe,Re,Pe,He,Ke,_t,Ue,ft,nn,kt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(te!==null)Fe=te.max.x-te.min.x,Re=te.max.y-te.min.y,Pe=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,Ke=te.min.y,_t=te.isBox3?te.min.z:0;else{let St=Math.pow(2,-K);Fe=Math.floor(E.width*St),Re=Math.floor(E.height*St),E.isDataArrayTexture?Pe=kt.depth:E.isData3DTexture?Pe=Math.floor(kt.depth*St):Pe=1,He=0,Ke=0,_t=0}X!==null?(Ue=X.x,ft=X.y,nn=X.z):(Ue=0,ft=0,nn=0);let Ft=me.convert(O.format),Bn=me.convert(O.type),Oe;O.isData3DTexture?(ue.setTexture3D(O,0),Oe=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ue.setTexture2DArray(O,0),Oe=z.TEXTURE_2D_ARRAY):(ue.setTexture2D(O,0),Oe=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Jn=xe.getParameter(z.UNPACK_ROW_LENGTH),bt=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),Gs=xe.getParameter(z.UNPACK_SKIP_PIXELS),kn=xe.getParameter(z.UNPACK_SKIP_ROWS),Vc=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,kt.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,kt.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,He),xe.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,_t);let us=E.isDataArrayTexture||E.isData3DTexture,Ws=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let St=B.get(E),An=B.get(O),$i=B.get(St.__renderTarget),Vt=B.get(An.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,$i.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let yn=0;yn<Pe;yn++)us&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,B.get(E).__webglTexture,K,_t+yn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,B.get(O).__webglTexture,Ae,nn+yn)),z.blitFramebuffer(He,Ke,He+Fe,Ke+Re,Ue,ft,Ue+Fe,ft+Re,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||B.has(E)){let St=B.get(E),An=B.get(O);xe.bindFramebuffer(z.READ_FRAMEBUFFER,F),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let $i=0;$i<Pe;$i++)us?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,K,_t+$i):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,K),Ws?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,An.__webglTexture,Ae,nn+$i):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,An.__webglTexture,Ae),K!==0?z.blitFramebuffer(He,Ke,He+Fe,Ke+Re,Ue,ft,Ue+Fe,ft+Re,z.COLOR_BUFFER_BIT,z.NEAREST):Ws?z.copyTexSubImage3D(Oe,Ae,Ue,ft,nn+$i,He,Ke,Fe,Re):z.copyTexSubImage2D(Oe,Ae,Ue,ft,He,Ke,Fe,Re);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ws?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Oe,Ae,Ue,ft,nn,Fe,Re,Pe,Ft,Bn,kt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Oe,Ae,Ue,ft,nn,kt.width,kt.height,Pe,Ft,kt.data):z.texSubImage3D(Oe,Ae,Ue,ft,nn,Fe,Re,Pe,Ft,Bn,kt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,Ue,ft,Fe,Re,Ft,Bn,kt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,Ue,ft,kt.width,kt.height,Ft,kt.data):z.texSubImage2D(z.TEXTURE_2D,Ae,Ue,ft,Fe,Re,Ft,Bn,kt);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Jn),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Gs),xe.pixelStorei(z.UNPACK_SKIP_ROWS,kn),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Vc),Ae===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Oe),xe.unbindTexture()},this.initRenderTarget=function(E){B.get(E).__webglFramebuffer===void 0&&ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ue.setTextureCube(E,0):E.isData3DTexture?ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ue.setTexture2DArray(E,0):ue.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){Q=0,k=0,J=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Pf="That's too big";var Bt=r=>typeof r!="number",Os=r=>r<0n?-r:r,Cf=r=>Os(r).toString(16).length*4;function o2(r,e){for(r=Os(r),e=Os(e);e;)[r,e]=[e,r%e];return r}function pt(r,e=1n){if(e===0n)throw new Error("Can't divide by zero");if(e<0n&&([r,e]=[-r,-e]),e!==1n){let n=o2(r,e);n!==1n&&([r,e]=[r/n,e/n])}let t={n:r,d:e};return Cf(r)>1e4||Cf(e)>1e4?Qt(t):t}function Po(r,e){let t=1n;for(;e>0;e=Math.floor(e/2))e%2&&(t*=r),r*=r;return t}var Co=r=>Po(10n,r);function Us(r){let[e,t=""]=r.split(".");return pt(BigInt(e+t||"0"),Co(t.length))}function tv(r,e){if(e>3e3)throw new Error(Pf);if(e<-3e3)return pt(0n);let t=Us(r);return e<0?No(t,pt(Co(-e))):Bs(t,pt(Co(e)))}var Ja=r=>Number.isSafeInteger(r)?pt(BigInt(r)):r;function Qt(r){if(!Bt(r))return r;let[e,t]=[Number(r.n),Number(r.d)];if(Number.isFinite(e)&&Number.isFinite(t))return e/t;let n=Io(r,17);return+`${n.neg?"-":""}${n.text[0]}.${n.text.slice(1)}e${n.exp}`}var Ic=r=>Bt(r)?r.n===0n:r===0,Lo=r=>Bt(r)?{n:-r.n,d:r.d}:-r;function Do(r,e){if(Bt(r)&&Bt(e))return pt(r.n*e.d+e.n*r.d,r.d*e.d);let[t,n]=[Qt(r),Qt(e)],i=t+n;return Math.abs(i)<1e-14*Math.max(Math.abs(t),Math.abs(n))?pt(0n):i}var Bs=(r,e)=>Bt(r)&&Bt(e)?pt(r.n*e.n,r.d*e.d):Ic(r)||Ic(e)?pt(0n):Qt(r)*Qt(e);function No(r,e){if(Ic(e))throw new Error("Can't divide by zero");return Bt(r)&&Bt(e)?pt(r.n*e.d,r.d*e.n):Qt(r)/Qt(e)}function jy(r,e){let t=Math.round(Math.pow(Number(r),1/e));if(!Number.isSafeInteger(t))return null;for(let n of[t,t-1,t+1])if(n>=0&&Po(BigInt(n),e)===r)return BigInt(n);return null}function Lc(r,e){if(Bt(r)&&Bt(e)){if(r.n===0n&&e.n<0n)throw new Error("Can't divide by zero");if(r.n===0n)return pt(e.n===0n?1n:0n);if(e.d<=100n){let t=Number(e.d),n=t%2===1;if(r.n<0n&&!n)throw new Error("Invalid input");let i=r.n<0n&&Os(e.n)%2n===1n,[s,o]=[t===1?Os(r.n):jy(Os(r.n),t),t===1?r.d:jy(r.d,t)],a=Number(Os(e.n));if(s!==null&&o!==null&&(s===1n||Cf(s)*a<=1e4*1.2)&&(o===1n||Cf(o)*a<=1e4*1.2)){let[c,u]=[s===1n?1n:Po(s,a),o===1n?1n:Po(o,a)],h=i?-1n:1n;return e.n<0n?pt(h*u,c):pt(h*c,u)}let l=Math.pow(Math.abs(Qt(r)),Qt(e));return i?-l:l}}return Math.pow(Qt(r),Qt(e))}function nv(r,e,t){if(!Bt(r)||!Bt(e)||r.d!==1n||e.d!==1n||r.n<0n||e.n<0n)throw new Error("Needs whole numbers");if(e.n>r.n)return pt(0n);let n=t||e.n*2n<=r.n?e.n:r.n-e.n;if(n>1000n)throw new Error(Pf);let i=1n;for(let s=0n;s<n;s++)i=t?i*(r.n-s):i*(r.n-s)/(s+1n);return pt(i)}function iv(r,e){let t=If(r)/Math.log10(e),n=Math.round(t);if(Bt(r)&&Math.abs(t-n)<1e-9){let i=Lc(pt(BigInt(e)),pt(BigInt(n)));if(Bt(i)&&i.n===r.n&&i.d===r.d)return pt(BigInt(n))}return t}function rv(r){let e=Bt(r)?r:Ja(r);if(!Bt(e)||e.d!==1n||e.n<0n)throw new Error("Factorial needs a whole number");if(e.n>1000n)throw new Error(Pf);let t=1n;for(let n=2n;n<=e.n;n++)t*=n;return pt(t)}function If(r){if(Qt(r)<=0&&!(Bt(r)&&r.n>0n))throw new Error("Invalid input");if(!Bt(r))return Math.log10(r);let e=Qt(r);if(Math.abs(e-1)<.01)return Math.log1p(Qt(Do(r,pt(-1n))))/Math.LN10;if(e>0&&Number.isFinite(e))return Math.log10(e);let t=Io(r,17);return t.exp+Math.log10(+`${t.text[0]}.${t.text.slice(1)}`)}function Io(r,e){if(!Bt(r)){let[u,h]=Math.abs(r).toExponential(e-1).split("e");return{neg:r<0,text:u.replace(".",""),exp:Number(h),whole:!1}}let t=Os(r.n);if(t===0n)return{neg:!1,text:"0",exp:0,whole:!0};let n=t.toString().length-r.d.toString().length;(n>=0?t<r.d*Co(n):t*Co(-n)<r.d)&&n--;let i=e-1-n,[s,o]=i>=0?[t*Co(i),r.d]:[t,r.d*Co(-i)],a=s/o,l=s%o;l*2n>=o&&a++;let c=a.toString();return c.length>e&&(c=c.slice(0,e),n++),{neg:r.n<0n,text:c,exp:n,whole:l===0n}}function ev(r,e,t){let n=r?"\u2212":"",i=e.replace(/0+$/,"")||"0";if(t>=15||t<-9)return`${n}${i[0]}${i.length>1?`.${i.slice(1)}`:""}\xD710^${String(t).replace("-","\u2212")}`;if(t<0)return`${n}0.${"0".repeat(-t-1)}${i}`;let s=i.slice(0,t+1).padEnd(t+1,"0");return n+s+(i.length>t+1?`.${i.slice(t+1)}`:"")}function ja(r){if(!Bt(r)){if(Number.isNaN(r))throw new Error("Invalid input");if(!Number.isFinite(r))throw new Error(Pf);if(r===0)return"0"}let e=Io(r,15);if(e.whole&&e.exp<15&&e.exp>=-9)return ev(e.neg,e.text,e.exp);let t=Io(r,e.exp>=15||e.exp<-9?10:Math.max(12,e.exp+1));return ev(t.neg,t.text,t.exp)}var sv=new Map;function a2(r){let e=r.replace(/\s+/g,"").replace(/-/g,"\u2212").replace(/\*/g,"\xD7").replace(/\//g,"\xF7"),t=[],n=0;for(;n<e.length;){let i=e.slice(n),s=/^(\d+\.?\d*|\.\d+)/.exec(i);if(s){let l=/^([\d.]+)E(−?\d+)/.exec(i);if(l&&l[1]===s[0]){t.push({k:"num",v:tv(s[0],Number(l[2].replace("\u2212","-")))}),n+=l[0].length;continue}let c=/^([\d.]+)°(?:([\d.]+)(?:′|(?![\d.])))?(?:([\d.]+)″?)?/.exec(i);if(c&&c[1]===s[0]){let[f,d="0",g="0"]=c.slice(1);if(/\..*\./.test(d)||/\..*\./.test(g)||d==="."||g===".")throw new Error("Invalid expression");t.push({k:"num",v:Do(Us(f),Do(No(Us(d),pt(60n)),No(Us(g),pt(3600n))))}),n+=c[0].length;continue}if(i[s[0].length]===".")throw new Error("Invalid expression");let u=/^[\d.]+×10\^−?\d+/.exec(i),h=u&&sv.get(u[0]);if(h!=null){t.push({k:"num",v:h}),n+=u[0].length;continue}t.push({k:"num",v:sv.get(s[0])??Us(s[0])}),n+=s[0].length;continue}let o=/^((?:sin|cos|tan)h?(?:⁻¹)?|log[₀-₉]+|abs|ln|lg)/.exec(i);if(o){t.push({k:"fn",v:o[1]}),n+=o[1].length;continue}let a=e[n];if(a==="\u221A"||a==="\u221B")t.push({k:"fn",v:a});else if(a==="\u03C0")t.push({k:"num",v:Math.PI});else if(a==="e")t.push({k:"num",v:Math.E});else if("+\u2212\xD7\xF7^CP".includes(a))t.push({k:"op",v:a});else if(a==="(")t.push({k:"lp"});else if(a===")")t.push({k:"rp"});else if(a==="%")t.push({k:"pct"});else if(a==="!")t.push({k:"fact"});else throw new Error("Invalid expression");n++}return t}var Hm=pt(1n,2n);function ov(r){let e={0:pt(0n),30:Hm,90:pt(1n),150:Hm,180:pt(0n)},t=(r%360+360)%360,n=e[t>180?t-180:t];return n===void 0?null:t>180?Lo(n):n}function l2(r,e,t){let n=Qt(e);if(t==="deg"){let a=Bt(e)?Qt(pt(e.n%(360n*e.d),e.d)):e%360,[l,c]=[ov(a),ov(a+90)];if(r==="sin"&&l)return l;if(r==="cos"&&c)return c;if(r==="tan"&&l&&c)return av(l,c);if(r==="tan"&&Math.abs(a%90)===45)return pt(Math.abs(a)%180===45==a>0?1n:-1n);n=a*Math.PI/180}let i=a=>Math.abs(a)<1e-15*Math.max(1,Math.abs(n))?pt(0n):a,[s,o]=[i(Math.sin(n)),i(Math.cos(n))];return r==="sin"?s:r==="cos"?o:av(s,o)}function av(r,e){if(Ic(e))throw new Error("Invalid input");return No(r,e)}function zm(r,e,t){if(r==="sin"||r==="cos"||r==="tan")return l2(r,e,t);if(r==="\u221A")return Lc(e,Hm);if(r==="\u221B")return Lc(e,pt(1n,3n));if(r==="abs")return(Bt(e)?e.n<0n:e<0)?Lo(e):e;if(r.startsWith("log")){let s=Number(r.slice(3).replace(/[₀-₉]/g,o=>String("\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089".indexOf(o))));if(s<2)throw new Error("Invalid input");return iv(e,s)}if(r==="lg")return Ja(If(e));if(r==="ln"){let s=Qt(e);return Ja(s>0&&Number.isFinite(s)&&Math.abs(s-1)>=.01?Math.log(s):If(e)*Math.LN10)}let n=Qt(e);if(r.includes("h")){let s={sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,"sinh\u207B\xB9":Math.asinh,"cosh\u207B\xB9":Math.acosh,"tanh\u207B\xB9":Math.atanh}[r](n);if(r==="tanh\u207B\xB9"&&Math.abs(n)>=1)throw new Error("Invalid input");return Ja(s)}if(r!=="tan\u207B\xB9"&&Math.abs(n)>1)throw new Error("Invalid input");let i=r==="sin\u207B\xB9"?Math.asin(n):r==="cos\u207B\xB9"?Math.acos(n):Math.atan(n);return Ja(t==="deg"?parseFloat((i*180/Math.PI).toPrecision(15)):i)}function c2(r,e){let t=0,n=()=>r[t],i=p=>!!p&&(p.k==="num"||p.k==="lp"||p.k==="fn"),s=!1,o=!1,a=()=>{let p=l();for(;;){let m=n();if(m&&m.k==="op"&&(m.v==="+"||m.v==="\u2212")){t++;let y=l();o&&(y=Bs(y,p)),p=Do(p,m.v==="+"?y:Lo(y))}else break}return p},l=()=>{let p=c(),m=s;for(;;){let y=n();if(y&&y.k==="op"&&(y.v==="\xD7"||y.v==="\xF7")){t++,m=!1;let T=c();p=y.v==="\xD7"?Bs(p,T):No(p,T)}else if(i(y))m=!1,p=Bs(p,u());else break}return o=m,p},c=()=>{let p=n();return p&&p.k==="op"&&p.v==="\u2212"?(t++,Lo(c())):p&&p.k==="op"&&p.v==="+"?(t++,c()):u()},u=()=>{let p=f();for(let m=n();m?.k==="op"&&(m.v==="C"||m.v==="P");m=n())t++,p=nv(p,f(),m.v==="P"),s=!1;return p},h=()=>{let p=n();return p?.k!=="op"||p.v!=="\u2212"&&p.v!=="+"?f():(t++,p.v==="\u2212"?Lo(h()):h())},f=()=>{let p=d(),m=n();if(m&&m.k==="op"&&m.v==="^"){t++;let y=Lc(p,h());return s=!1,y}return p},d=()=>{let p=g();for(s=!1;;){let m=n();if(m?.k==="pct")t++,p=No(p,pt(100n)),s=!0;else if(m?.k==="fact")t++,p=rv(p),s=!1;else break}return p},g=()=>{let p=r[t++];if(!p)throw new Error("Incomplete expression");if(p.k==="num")return p.v;if(p.k==="lp"){let m=a();return n()?.k==="rp"&&t++,m}if(p.k==="fn"){if(i(r[t])&&r[t].k!=="lp")return zm(p.v,g(),e);let m=r[t];if(m?.k==="op"&&m.v==="\u2212"&&i(r[t+1]))return t++,zm(p.v,Lo(g()),e);if(r[t]?.k!=="lp")throw new Error("Invalid expression");t++;let y=a();return n()?.k==="rp"&&t++,zm(p.v,y,e)}throw new Error("Invalid expression")},_=a();if(t!==r.length)throw new Error("Invalid expression");return _}function Lf(r,e="deg"){try{let t=r.replace(/[+\-−×÷^*/CPE]+$/,"");if(!t)return{ok:!1,error:"Incomplete expression"};let n=c2(a2(t),e);return{ok:!0,value:ja(n),exact:n}}catch(t){return{ok:!1,error:t instanceof Error?t.message:"Error"}}}var Vm=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],u2=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function lv(r){let e=Math.floor(r/100),t=r%100,n=t<20?Vm[t]:u2[Math.floor(t/10)]+(t%10?"-"+Vm[t%10]:"");return[e?`${Vm[e]} Hundred`:"",n].filter(Boolean).join(" ")}function cv(r,e){if(r===0)return"Zero";let t=[],n=e?[[1e7,"Crore"],[1e5,"Lakh"],[1e3,"Thousand"]]:[[1e12,"Trillion"],[1e9,"Billion"],[1e6,"Million"],[1e3,"Thousand"]];for(let[i,s]of n)if(r>=i){let o=Math.floor(r/i);t.push(`${o>=1e3?cv(o,e):lv(o)} ${s}`),r%=i}return r&&t.push(lv(r)),t.join(" ")}var h2=["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"];function Df(r,e=!1){let t=r.replace(/−/g,"-").replace(/,/g,"").trim(),n=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!n||n[2].length>15)return null;let i=parseInt(n[2],10),s=n[3]??"",o=cv(i,e);return s&&(o+=" Point "+s.slice(0,6).split("").map(a=>h2[+a]).join(" ")+(s.length>6?"\u2026":"")),(n[1]&&(i>0||/[1-9]/.test(s))?"Minus ":"")+o}function f2(r,e){if(e>5000n)return null;let t=new Map,n=r%e,i="";for(;n!==0n&&!t.has(n);)t.set(n,i.length),n*=10n,i+=n/e,n%=e;if(n===0n)return null;let s=t.get(n);return i.length-s>60?null:`${r/e}.${i.slice(0,s)}[${i.slice(s)}]`}var d2="\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079",uv=r=>String(r).replace(/\d/g,e=>d2[+e]);function p2(r){if(!Number.isInteger(r)||r<2||r>1e12)return null;let e=[],t=r;for(let n=2;n*n<=t;n+=n===2?1:2){let i=0;for(;t%n===0;)t/=n,i++;i&&e.push(i>1?n+uv(i):String(n))}return t>1&&e.push(String(t)),e.length===1&&e[0]===String(r)?"It is a prime number":e.join(" \xD7 ")}function m2(r){if(!Number.isInteger(r)||r<1||r>3999)return null;let e=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],t="";for(let[n,i]of e)for(;r>=n;r-=n)t+=i;return t}function hv(r,e){let t=ja(r),n=[],i=(a,l)=>n.push(l?{label:a,value:l}:null),s=Qt(r)<0?"\u2212":"";if(Bt(r)){let a=r.n<0n?-r.n:r.n,{d:l}=r;if(l===1n){let c=a.toString();if(c.length>15&&c.length<=400?i(`All ${c.length} digits`,s+c):c.length>400&&i("How long is it?",`${c.length} digits`),a<=1000000000000n){let u=Number(a);i("Made of primes",p2(u));let[h,f]=[Math.round(Math.sqrt(u)),Math.round(Math.cbrt(u))];u>1&&h*h===u&&i("Perfect square",`${h} \xD7 ${h}`),u>1&&f*f*f===u&&i("Perfect cube",`${f} \xD7 ${f} \xD7 ${f}`),s||i("Roman",m2(u)),!s&&u>9&&u<65536&&i("Binary",u.toString(2)),!s&&u>9&&i("Hex",u.toString(16).toUpperCase())}}else{l<=1000000n&&(i("Exact fraction",`${s}${a}/${l}`),a>l&&i("Mixed number",`${s}${a/l} and ${a%l}/${l}`));let c=f2(a,l);if(c)i("Repeats forever",s+c.replace("["," (").replace("]",")\u2026").replace(". (",".("));else{let u=Io(r,40),h=t.replace(/\D/g,"").replace(/^0+/,"");if(u.whole&&u.exp>-9&&u.text.replace(/0+$/,"").length>h.length){let f=u.text.replace(/0+$/,"");i("All the digits",s+(u.exp<0?`0.${"0".repeat(-u.exp-1)}${f}`:`${f.slice(0,u.exp+1)}.${f.slice(u.exp+1)}`))}}}}let o=Math.abs(Qt(r));if(o>0&&o<10&&!Number.isInteger(o)&&i("As a percentage",`${ja(Bs(r,pt(100n)))}%`),o>=1e4&&o<1e15){let a=Io(r,6),l=a.text.replace(/0+$/,"");i("In science",`${s}${l[0]}${l.length>1?"."+l.slice(1):""} \xD7 10${uv(a.exp)}`)}return i("In words",Df(t,e)),n.filter(a=>a!==null)}function g2(r){let[e,t=""]=r.split(".");return e.length>1?pt(Po(10n,e.length-2)):t?pt(1n,Po(10n,Math.min(t.length,4))):pt(1n)}function fv(r,e){let t=Do(Us(r),Bs(g2(r),pt(BigInt(e))));return Qt(t)<=0?"0":ja(t)}var _2=new Float64Array(1),xI=new Int32Array(_2.buffer);function Gm(r,e){if(e===um)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===qa||e===Ec){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===qa)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function dv(r){let e=new Map,t=new Map,n=r.clone();return pv(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function pv(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)pv(r.children[n],e.children[n],t)}var Nf=class extends Er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $m(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new Jm(t)}),this.register(function(t){return new ag(t)}),this.register(function(t){return new lg(t)}),this.register(function(t){return new cg(t)}),this.register(function(t){return new eg(t)}),this.register(function(t){return new tg(t)}),this.register(function(t){return new ng(t)}),this.register(function(t){return new ig(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new rg(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new og(t)}),this.register(function(t){return new sg(t)}),this.register(function(t){return new Qm(t)}),this.register(function(t){return new Ff(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ff(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ug(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);o=rs.resolveURL(c,this.path)}else o=rs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ba(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yv){try{o[ht.KHR_BINARY_GLTF]=new hg(e)}catch(h){i&&i(h);return}s=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:o[h]=new Ym;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new fg(s,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[h]=new dg;break;case ht.KHR_MESH_QUANTIZATION:o[h]=new pg;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function x2(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Jt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qm=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],li);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fc(u),c.distance=h;break;case"spot":c=new hc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Dr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ym=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return yi}extendParams(e,t,n){let i=[];e.color=new Be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],li),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,qt))}return Promise.all(i)}},Km=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$m=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(s,s)}return Promise.all(i)}},Zm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Jm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},eg=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],li)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},tg=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ng=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(s[0],s[1],s[2],li),Promise.all(i)}},ig=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},rg=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(s[0],s[1],s[2],li),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qt)),Promise.all(i)}},sg=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},og=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},ag=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},lg=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cg=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ff=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},ug=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Ki.TRIANGLES&&c.mode!==Ki.TRIANGLE_STRIP&&c.mode!==Ki.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new Je,p=new W,m=new Di,y=new W(1,1,1),T=new Is(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),T.setMatrixAt(M,_.compose(p,m,y));let v=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];T.instanceColor=new qi(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){let x=T.geometry;v=new pn,v.name=x.name;for(let b in x.attributes)v.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)v.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)v.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),T.geometry=v}let S=l[M];v.setAttribute(M,new qi(S.array,S.itemSize,S.normalized))}Zt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),d.push(T)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},yv="glTF",Dc=12,mv={JSON:1313821514,BIN:5130562},hg=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Dc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Dc,s=new DataView(e,Dc),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===mv.JSON){let c=new Uint8Array(e,Dc+o,a);this.content=n.decode(c)}else if(l===mv.BIN){let c=Dc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=gg[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=gg[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=el[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}h(d)},a,c,li,f)})})}},dg=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pg=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},Of=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,p=-2*d+3*f,m=d-f,y=1-p,T=m-f+h;for(let v=0;v!==a;v++){let M=o[_+v+a],S=o[_+v+l]*u,x=o[g+v+a],b=o[g+v]*u;s[v]=y*M+T*S+p*x+m*b}return s}},y2=new Di,mg=class extends Of{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return y2.fromArray(s).normalize().toArray(s),s}},Ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},el={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gv={9728:Ht,9729:bn,9984:Wa,9985:Fh,9986:yc,9987:Rr},_v={33071:Gi,33648:Sa,10497:vr},Wm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v2={CUBICSPLINE:void 0,LINEAR:xo,STEP:_o},Xm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S2(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new So({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),r.DefaultMaterial}function Fo(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function M2(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function b2(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w2(r){let e,t=r.extensions&&r.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qm(t.attributes):e=r.indices+":"+qm(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+qm(r.targets[n]);return e}function qm(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function _g(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T2(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var E2=new Je,xg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new dc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ba(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Fo(s,a,i),Dr(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(rs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Wm[i.type],a=el[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Fn(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Wm[i.type],c=el[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,p;if(d&&d!==h){let m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,T=t.cache.get(y);T||(_=new c(a,m*d,i.count*d/u),T=new Ia(_,d/u),t.cache.add(y,T)),p=new La(T,l,f%d/u,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),p=new Fn(_,l,g);if(i.sparse!==void 0){let m=Wm.SCALAR,y=el[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new y(o[1],T,i.sparse.count*m),S=new c(o[2],v,i.sparse.count*l);a!==null&&(p=new Fn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,b=M.length;x<b;x++){let C=M[x];if(p.setX(C,S[x*l]),l>=2&&p.setY(C,S[x*l+1]),l>=3&&p.setZ(C,S[x*l+2]),l>=4&&p.setW(C,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=gv[f.magFilter]||bn,u.minFilter=gv[f.minFilter]||Rr,u.wrapS=_v[f.wrapS]||vr,u.wrapT=_v[f.wrapT]||vr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==bn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let _=d;t.isImageBitmapLoader===!0&&(_=function(p){let m=new wn(p);m.needsUpdate=!0,d(m)}),t.load(rs.resolveURL(f,s.path),_,void 0,g)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Dr(f,o),f.userData.mimeType=o.mimeType||T2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Oa,xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fa,xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return So}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let h=i[ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],li),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,qt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=$n);let u=s.alphaMode||Xm.OPAQUE;if(u===Xm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xm.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==yi&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ze(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==yi&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==yi){let h=s.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],li)}return s.emissiveTexture!==void 0&&o!==yi&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,qt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Dr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Fo(i,h,s),h})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xv(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=w2(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=xv(new pn,c,t),c.mode===Ki.TRIANGLE_STRIP?f=f.then(d=>Gm(d,Ec)):c.mode===Ki.TRIANGLE_FAN&&(f=f.then(d=>Gm(d,qa))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?S2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],p=o[d],m,y=c[d];if(p.mode===Ki.TRIANGLES||p.mode===Ki.TRIANGLE_STRIP||p.mode===Ki.TRIANGLE_FAN||p.mode===void 0){let T=s.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&v?new jl(_,y):new ln(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Ki.LINES)m=new tc(_,y);else if(p.mode===Ki.LINE_STRIP)m=new vo(_,y);else if(p.mode===Ki.LINE_LOOP)m=new nc(_,y);else if(p.mode===Ki.POINTS)m=new ic(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&b2(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Dr(m,s),p.extensions&&Fo(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Fo(i,h[0],s),h[0];let f=new Nn;s.extensions&&Fo(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(Qa.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Je;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ec(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],_=d.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],p=h[4],m=[];for(let T=0,v=f.length;T<v;T++){let M=f[T],S=d[T],x=g[T],b=_[T],C=p[T];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,S,x,b,C);if(R)for(let D=0;D<R.length;D++)m.push(R[D])}let y=new cc(s,void 0,m);return Dr(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,E2)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new W().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Da:c.length>1?u=new Nn:c.length===1?u=c[0]:u=new Zt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Dr(u,s),s.extensions&&Fo(n,u,s),s.matrix!==void 0){let h=new Je;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Nn;n.name&&(s.name=i.createUniqueName(n.name)),Dr(s,n),n.extensions&&Fo(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?s.add(dv(f)):s.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof xi||f instanceof wn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ks[s.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ks[s.path]){case ks.weights:u=ts;break;case ks.rotation:u=ns;break;case ks.translation:case ks.scale:u=Ds;break;default:n.itemSize===1?u=ts:u=Ds;break}let h=i.interpolation!==void 0?v2[i.interpolation]:xo,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let _=new u(l[d]+"."+ks[s.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_g(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ns?mg:Of;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A2(r,e,t){let n=e.attributes,i=new Ni;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),a.normalized){let u=_g(el[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new W,l=new W;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=_g(el[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Kn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function xv(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=gg[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ut.workingColorSpace!==li&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Dr(r,e),A2(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?M2(r,e.targets,t):r})}var vv=String.raw`(?:(?:sin|cos|tan)h?(?:⁻¹)?|log[₀-₉]+|abs|ln|lg|√|∛)`,R2=["+","\u2212","\xD7","\xF7","^","C","P"],Uf=String.raw`(?:\d+\.?\d*|\.\d+)`,C2=new RegExp(`(${Uf}\xB0(?:${Uf}\u2032?)?(?:${Uf}\u2033?)?|${Uf}(?:E\u2212?\\d+)?|\u03C0|e)$`),P2=new RegExp(`(?:${vv}\\(|.)$`),Sv=r=>r.replace(P2,"");var Mv=r=>/[\d)πe%!°′″]$/.test(r),Bf=(r,e)=>(Mv(r)?`${r}\xD7`:r)+e;function yg(r,e){if(/E−?$/.test(r))return e==="\u2212"&&r.endsWith("E")?`${r}\u2212`:r;if(r==="")return e==="\u2212"?"\u2212":r;let t=r.slice(-1);if(t==="(")return e==="\u2212"?r+e:r;if(R2.includes(t)){let n=r.slice(0,-1);return n===""||n.endsWith("(")?r:n+e}return r+e}function Nc(r){let e=r.replace(/!+$/,"");if(!e.endsWith(")"))return C2.exec(e)?.index??-1;let t=0;for(let n=e.length-1;n>=0;n--)if(e[n]===")")t++;else if(e[n]==="("&&--t===0)return new RegExp(`${vv}$`).exec(e.slice(0,n))?.index??n;return-1}function vg(r,e){let t=Nc(r);if(t<0)return Mv(r)?r+e:r;let n=r[t-1]!=="^";for(;t>0&&r[t-1]==="^";){let i=Nc(r.slice(0,t-1));if(i<0)return r;t=i}return n?r+e:`${r.slice(0,t)}(${r.slice(t)})${e}`}function bv(r){let e=Nc(r);if(e<0)return r;let[t,n]=[r.slice(0,e),r.slice(e)];return/[÷^CP\d)πe!°′″]$/.test(t)?`${t}(1\xF7(${n}))`:`${t}1\xF7(${n})`}function wv(r){let e=/E(−?)(\d*)$/.exec(r);if(e)return`${r.slice(0,e.index)}E${e[1]?"":"\u2212"}${e[2]}`;let t=Nc(r);if(t<0)return r;let[n,i]=[r.slice(0,t),r.slice(t)],s=/^\(−(.+)\)$/.exec(i)?.[1];return n+(s&&Nc(s)===0?s:`(\u2212${i})`)}var Iv=(r,e,t,n=40)=>Array.from({length:n},(i,s)=>{let o=s/n*Math.PI*2,a=Math.cos(o),l=Math.sin(o);return[r/2*Math.sign(a)*Math.abs(a)**(2/t),e/2*Math.sign(l)*Math.abs(l)**(2/t)]}),Sg=(r,e)=>[[r/2,e/2],[-r/2,e/2],[-r/2,-e/2],[r/2,-e/2]],Lv=(r,e,t,n=10)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([i,s,o])=>Array.from({length:n+1},(a,l)=>{let c=(o+90*l/n)*Math.PI/180;return[i*(r/2-t)+t*Math.cos(c),s*(e/2-t)+t*Math.sin(c)]})),Dv=(r,e,t)=>r.map(([n,i])=>[(n-50)/100*e,(50-i)/100*t]).reverse(),kf=(r,e,t)=>[0,.2,.4,.6,.8,1].map(n=>[0,1].map(i=>(1-n)**2*r[i]+2*n*(1-n)*e[i]+n*n*t[i])),I2=[...kf([82,2],[83,17],[98,18]),...kf([98,82],[83,83],[82,98]),...kf([18,98],[17,83],[2,82]),...kf([2,18],[17,17],[18,2])],L2=(r,e)=>Array.from({length:96},(t,n)=>{let i=n/96*Math.PI*2,s=.42+.08*Math.abs(Math.cos(i*6))**.6;return[r*s*Math.cos(i),e*s*Math.sin(i)]});function Oc(r,{flat:e,back:t,size:n}={}){let i=r[0][0].length,s=[],o=[],a=[],l=[],c=([f,d],g,_)=>{s.push(f,d,g),o.push(_),a.push(n?f/n[0]+.5:0,n?.5-d/n[1]:0)};r.forEach(([f,d,g=0])=>f.forEach(_=>c(_,d,g)));for(let f=0;f<r.length-1;f++)for(let d=0;d<i;d++){let g=f*i+d,_=f*i+(d+1)%i;l.push(g,_,_+i,g,_+i,g+i)}let u=(f,d)=>{let[g,_,p=0]=r[f],m=s.length/3;g.forEach(y=>c(y,_,p)),c([0,1].map(y=>g.reduce((T,v)=>T+v[y],0)/i),_,p);for(let y=0;y<i;y++)d?l.push(m+y,m+(y+1)%i,m+i):l.push(m+(y+1)%i,m+y,m+i)};u(r.length-1,!0),t&&u(0,!1);let h=new pn;if(h.setAttribute("position",new wt(s,3)),h.setAttribute("uv",new wt(a,2)),h.setAttribute("aRim",new wt(o,1)),h.setIndex(l),n){let f=h.attributes.uv.clone();for(let d=0;d<f.count;d++)s[d*3+2]<-.3&&f.setXY(d,.5,.004);h.setAttribute("uv1",f)}return e&&(h=h.toNonIndexed()),h.computeVertexNormals(),h}var zs=(r,e)=>{let t=Math.max(...r.map(i=>i[0])),n=Math.max(...r.map(i=>i[1]));return r.map(([i,s])=>[i*(1-e/t),s*(1-e/n)])},tl=(r,e,t,n,i,s,o)=>{let a=[],c=(u,h)=>a.push([Lv(r-2*u,e-2*u,Math.max(t-u,.02)),h]);for(let u=0;u<=7;u++){let h=Math.PI/2*u/7;c(n*(1-Math.sin(h)),i+n*(1-Math.cos(h)))}for(let u=0;u<=7;u++){let h=Math.PI/2*u/7;c(n*(1-Math.cos(h)),s-n*(1-Math.sin(h)))}return Oc(a,{back:!0,size:o})};function zf(r,e,t,n,i,s,o,a=16){let l=[],c=(_,p,m)=>_+(p-_)*m;for(let _=0;_<=a;_++){let p=_/a;l.push(Lv(c(r,n,p),c(e,i,p),c(t,s,p)).map(([m,y])=>[m,y,o(p)]))}l.unshift(l[0].map(([_,p])=>[_,p,0]));let u=l[0].length,h=[],f=l.flat(2),d=[];for(let _=0;_<l.length-1;_++)for(let p=0;p<u;p++){let m=_*u+p,y=_*u+(p+1)%u;h.push(m,y,y+u,m,y+u,m+u)}for(let _=0;_<f.length;_+=3)d.push(f[_]/r+.5,f[_+1]/e+.5);let g=new pn;return g.setAttribute("position",new wt(f,3)),g.setAttribute("uv",new wt(d,2)),g.setIndex(h),g.computeVertexNormals(),g}var D2=r=>{let e=t=>Iv(r*t,r*t,2,48);return Oc([[e(.6),0],[e(.6),.08],[e(.94),.09,1],[e(1),.13,1],[e(.99),.18,1],[e(.95),.205,1],[e(.91),.2,1],[e(.9),.18,1],[e(.895),.18],[e(.6),.17],[e(.3),.165]])},Mg=(r,e,t,n)=>Oc([[Sg(r,e),0],[Sg(r,e),n*.42],[Sg(r-2*t,e-2*t),n]],{flat:!0}),Tv=(r,e)=>Oc([[r,.01],[r,.1],[zs(r,.015),.115],[zs(r,e),.115],[zs(r,e+.004),.135,1],[zs(r,e+.022),.135,1],[zs(r,e+.026),.115]]),N2=(r,e,t)=>{let n=Iv(r,e,t,48),i=Math.min(r,e)*.105,s=[[zs(n,.03),0]];for(let a=0;a<=10;a++){let l=a/10;s.push([zs(n,i*l),.03+.15*Math.sin(Math.PI*(.08+.84*l))**.8,1])}let o=zs(n,i+.004);for(let a=0;a<=6;a++){let l=a/6;s.push([o.map(([c,u])=>[c*(1-l*.92),u*(1-l*.92)]),.07+.1*Math.sin(Math.PI/2*l**.6)])}return Oc(s)},Ev={number:[[[14,3],[86,3],[97,20],[97,80],[86,97],[14,97],[3,80],[3,20]],[[24,21],[76,21],[82,31],[82,69],[76,79],[24,79],[18,69],[18,31]]],function:[[[20,4],[80,4],[97,50],[80,96],[20,96],[3,50]],[[28,22],[72,22],[83,50],[72,78],[28,78],[17,50]]],equals:[[[8,6],[50,2],[92,6],[98,50],[92,94],[50,98],[8,94],[2,50]],[[23,24],[50,19],[77,24],[83,50],[77,76],[50,81],[23,76],[17,50]]],operator:[48,34].map(r=>Array.from({length:12},(e,t)=>[50+r*Math.cos((t+.5)/12*6.2832),50+r*Math.sin((t+.5)/12*6.2832)]))};function Av(r,e,t,n){let[i,s]=r.map(h=>Dv(h,e,t)),o=[],a=i.length,l=n*.34,c=(...h)=>h.forEach(f=>o.push(...f));i.forEach((h,f)=>{let d=i[(f+1)%a],g=[...s[f],n],_=[...s[(f+1)%a],n],p=[...h,l],m=[...d,l],y=[(h[0]+d[0])/2,(h[1]+d[1])/2,l],T=v=>[v[0]*.84,v[1]*.84,0];c(p,y,g,y,_,g,y,m,_,T(h),T(d),m,T(h),m,p,g,_,[0,0,n])});let u=new pn;return u.setAttribute("position",new wt(o,3)),u.setAttribute("aRim",new wt(new Float32Array(o.length/3),1)),u.computeVertexNormals(),u}var Fc=r=>Object.fromEntries([["number",.85,.78],["function",.85,.78],["operator",.85,.78],["equals",.85,.78],["mem",.66,.36],["head",.44,.42]].map(([e,t,n])=>[e,r(e,t,n)])),bg=(r,e,t,n)=>{let i=document.createElement("canvas");i.width=r,i.height=e,t(i.getContext("2d"),r,e);let s=new br(i);return s.colorSpace=qt,s.anisotropy=4,n&&(s.wrapS=s.wrapT=vr,s.repeat.set(...n)),s},F2=r=>bg(256,256,(e,t)=>{let n=t/66;e.fillStyle=r.background,e.fillRect(0,0,t,t),e.scale(n,n),e.globalAlpha=.5,e.fillStyle=r.operatorKey;for(let i=0;i<6;i++)e.beginPath(),e.arc(33+9*Math.cos(i*Math.PI/3),33+9*Math.sin(i*Math.PI/3),5,0,7),e.fill();e.fillStyle=r.numberKey,e.beginPath(),e.arc(33,33,4,0,7),e.fill(),e.fillStyle=r.primaryText,e.fill(new Path2D("M0 0Q14 2 16 16Q2 14 0 0ZM66 66Q52 64 50 50Q64 52 66 66ZM66 0Q64 14 50 16Q52 2 66 0ZM0 66Q2 52 16 50Q14 64 0 66Z"))},[4.26/.66,8.56/.66]),O2=r=>bg(1107,750,(e,t,n)=>{e.fillStyle=r.equalsKey,e.fillRect(0,0,t,n);let i=s=>{for(let o=0;o<s/30;o++)e.fillStyle=o%2?r.numberKey:r.operatorKey,e.beginPath(),e.moveTo(o*30,33),e.quadraticCurveTo(o*30+15,0,o*30+30,33),e.fill()};for(let[s,o,a,l]of[[0,0,0,t],[t,n,2,t],[t,0,1,n],[0,n,3,n]])e.save(),e.translate(s,o),e.rotate(a*Math.PI/2),i(l),e.restore()}),U2=r=>bg(128,128,(e,t)=>{e.fillStyle=r.background,e.fillRect(0,0,t,t);for(let[n,i]of[[64,64],[0,0],[128,0],[0,128],[128,128]]){let s=e.createRadialGradient(n-8,i-12,2,n,i,62);s.addColorStop(0,"#6d3a56"),s.addColorStop(.55,r.background),s.addColorStop(1,"#0d0409"),e.fillStyle=s,e.beginPath(),e.moveTo(n,i-64),e.lineTo(n+64,i),e.lineTo(n,i+64),e.lineTo(n-64,i),e.fill()}},[4.26/.64,8.56/.64]),Hf=2.22,Rv="#c9cdcb",Cv="#e8edf3",Pv=(r,e=.75)=>t=>.02+r*Math.sin(Math.PI*t)**e,Nv={typewriter:(r,e)=>({keys:Fc((t,n,i)=>D2(t==="mem"||t==="head"?.42:.72)),key:{roughness:.28,clearcoat:.8},rim:[Rv,1,.25],label:.86,body:[tl(4.26,8.56,.34,.16,-.74,0,[4.26,8.56]),{roughness:.32,clearcoat:.7,clearcoatRoughness:.2}],extra(t){t.add(e(zf(3.72,2.5,.04,3,1.7,.03,s=>.046-(s>.3?.03:0),6),{color:"#F5EFDF",roughness:.95},[0,Hf,0]));let n=new Ua(.135,.135,4.5,28).rotateZ(Math.PI/2),i=new Ua(.2,.2,.2,28).rotateZ(Math.PI/2);t.add(e(n,{color:"#17181a",roughness:.45},[0,.99,.1]));for(let s of[-1,1])t.add(e(i,{color:"#17181a",roughness:.3,clearcoat:1},[s*2.34,.99,.1]));t.add(e(new jr(3.7,.1,.03),{color:Rv,metalness:1,roughness:.3},[0,1.12,.21])),t.add(e(new jr(.035,.2,.05),{color:"#9E2B25",roughness:.4},[1.62,1.13,.23]))}}),chocolate:(r,e)=>({keys:Fc((t,n,i)=>t==="mem"?Mg(.73,.42,.055,.15):t==="head"?Mg(.46,.44,.06,.15):Mg(.915,.855,.1,.27)),key:{roughness:.36,clearcoat:.55,clearcoatRoughness:.3,flatShading:!0},label:1.05,body:[tl(4.26,8.56,.12,.07,-.74,0,[4.26,8.56]),{roughness:.42,clearcoat:.4}],extra(t){let n=new sr(3.72,.2,46,2),i=n.attributes.position;for(let o=0;o<i.count;o++){let a=Math.sin(o*91.7)*.5+.5;i.setZ(o,a*.06),i.getY(o)<-.09&&i.setY(o,-.02-a*.13)}let s=n.toNonIndexed();s.computeVertexNormals(),t.add(e(s,{color:Cv,metalness:1,roughness:.3,flatShading:!0,side:$n},[0,3.24,.07]));for(let o of[3.38,.99])t.add(e(tl(3.74,o>2?.2:.17,.03,.02,0,.13),{color:r.equalsKey,roughness:.5},[0,o,.01]))}}),truckart:(r,e)=>({keys:Fc((t,n,i)=>t==="operator"||t==="equals"?Tv(L2(.9,.84),.13):Tv(Dv(I2,n,i),n<.7?.035:.055)),key:{roughness:.4,clearcoat:.9,clearcoatRoughness:.15},rim:[r.functionKey,0,.35],label:1,body:[tl(4.26,8.56,.2,.09,-.74,0,[4.26,8.56]),{map:F2(r),color:"#ffffff",roughness:.45,clearcoat:.6}],extra(t,n){t.add(e(zf(3.69,2.5,.09,3.44,2.17,.03,l=>.09-(l>.94?.04:0),16),{map:O2(r),roughness:.4,clearcoat:.7},[0,Hf,0]));let i=new ac(.045,12,10),s=[],o=new Be;for(let l=0;l<15;l++)s.push([-1.68+l*.24,.93-l%2*.03,.07,l%2?r.operatorKey:r.numberKey]);for(let l of n)if(l.kind==="number"||l.kind==="function")for(let c of[-1,1])for(let u of[-1,1])s.push([l.x+c*.385,l.y+u*.35,.06,r.operatorKey]);let a=e(i,{color:"#ffffff",roughness:.3,clearcoat:1},[0,0,0],s.length);s.forEach(([l,c,u,h],f)=>{a.setMatrixAt(f,new Je().makeTranslation(l,c,u)),a.setColorAt(f,o.set(h))}),t.add(a)}}),chrome:(r,e)=>({keys:Fc((t,n,i)=>N2(n,i,{number:3.6,function:4.6,operator:2.1,equals:2.8,mem:4,head:4}[t])),key:{roughness:.16,clearcoat:1,clearcoatRoughness:.05},rim:["#dfe6ee",1,.1],label:.86,body:[tl(4.26,8.56,.5,.26,-.74,0,[4.26,8.56]),{color:"#59636f",metalness:1,roughness:.24}],extra(t){t.add(e(zf(3.74,2.56,.34,3.42,2.14,.24,Pv(.24,.8),20),{color:"#dfe6ee",metalness:1,roughness:.08},[0,Hf-.02,0]))}}),gems:(r,e)=>({keys:Fc((t,n,i)=>Av(Ev[t==="mem"||t==="head"?"function":t],n*1.04,i*1.04,n<.7?.17:.27)),key:{roughness:.3,clearcoat:.3,clearcoatRoughness:.1,flatShading:!0},label:1,body:[tl(4.26,8.56,.42,.3,-.74,0,[4.26,8.56]),{map:U2(r),color:"#ffffff",roughness:.95,clearcoat:0,sheen:0}],extra(t){t.add(e(zf(3.72,2.52,.28,3.44,2.16,.18,Pv(.14,.6),14),{color:Cv,metalness:1,roughness:.14},[0,Hf,0]));let n=e(Av(Ev.operator,.3,.3,.14),{color:"#ffffff",roughness:.05,clearcoat:1,flatShading:!0},[0,0,0],5);[r.equalsKey,r.operatorKey,r.numberKey,r.operatorKey,r.equalsKey].forEach((i,s)=>{let o=s===2?1.05:.72;n.setMatrixAt(s,new Je().makeScale(o,o,o).setPosition((s-2)*.27,3.41,.12)),n.setColorAt(s,new Be(i))}),t.add(n)}})};var Uc={body:[4.26,8.56],screen:[3.5100000000000002,2.23],keys:[{label:"flask",kind:"head",x:-1.575,y:3.83},{label:"time",kind:"head",x:.135,y:3.83},{label:"build",kind:"head",x:.615,y:3.83},{label:"settings",kind:"head",x:1.095,y:3.83},{label:"palette",kind:"head",x:1.575,y:3.83},{label:"MC",kind:"mem",x:-1.515,y:.7},{label:"MR",kind:"mem",x:-.755,y:.7},{label:"M+",kind:"mem",x:.005,y:.7},{label:"M\u2212",kind:"mem",x:.755,y:.7},{label:"Ans",kind:"mem",x:1.515,y:.7},{label:"AC",kind:"function",x:-1.42,y:-.04},{label:"\u232B",kind:"function",x:-.47,y:-.04},{label:"%",kind:"function",x:.48,y:-.04},{label:"\xF7",kind:"operator",x:1.42,y:-.04},{label:"7",kind:"number",x:-1.42,y:-.92},{label:"8",kind:"number",x:-.47,y:-.92},{label:"9",kind:"number",x:.48,y:-.92},{label:"\xD7",kind:"operator",x:1.42,y:-.92},{label:"4",kind:"number",x:-1.42,y:-1.81},{label:"5",kind:"number",x:-.47,y:-1.81},{label:"6",kind:"number",x:.48,y:-1.81},{label:"\u2212",kind:"operator",x:1.42,y:-1.81},{label:"1",kind:"number",x:-1.42,y:-2.69},{label:"2",kind:"number",x:-.47,y:-2.69},{label:"3",kind:"number",x:.48,y:-2.69},{label:"+",kind:"operator",x:1.42,y:-2.69},{label:"\xB1",kind:"number",x:-1.42,y:-3.58},{label:"0",kind:"number",x:-.47,y:-3.58},{label:".",kind:"number",x:.48,y:-3.58},{label:"=",kind:"equals",x:1.42,y:-3.58}]};var Fv={"flask-outline":"M169 415Q171 416 256 416Q341 416 343 414Q350 411 351 405Q352 402 352 401Q354 396 348 389Q343 384 330 384H320V343Q320 297 324 287Q326 283 390 182Q453 82 457 74Q464 60 464 43Q464 26 456 11Q440 -23 402 -31Q396 -32 256 -32Q116 -32 110 -31Q88 -26 72 -12Q56 3 50 25Q48 32 48 43Q48 60 55 74Q59 82 122 183Q186 284 188 287Q192 297 192 343V384H182Q164 384 161 396Q158 408 169 415ZM288 346V384H256H225L224 340V296L222 287Q219 279 216 272Q212 264 180 213Q148 162 147 161L237 160H238H239H240H241H242H243H244H245H246H247H256L365 161Q364 162 332 213Q300 264 297 269Q290 282 288 299Q288 307 288 346ZM404 99Q404 99 404 99L386 128H256H126L106 97Q84 61 82 54Q77 37 87 21Q97 5 114 1Q119 0 256 0Q393 0 398 1Q416 5 426 22Q435 38 430 55Q428 62 404 99Z","calculator-outline":"M131 414Q135 415 257 415H379L384 413Q394 410 402 402Q413 390 416 374Q416 366 416 187Q416 8 414 3Q407 -23 381 -30Q376 -32 261 -32Q136 -33 127 -29Q105 -21 98 2L96 8V192V376L98 382Q106 407 131 414ZM376 382 373 384H257Q141 384 139 384Q137 383 133 379Q129 375 128 371Q128 367 128 189V10L131 7Q134 4 136 2Q138 0 256 0Q374 0 376 2Q378 4 381 7L384 10V192V373L381 377Q379 380 376 382ZM153 350Q156 352 256 352Q356 352 359 350Q366 347 367 340Q368 337 368 302L367 267L365 263Q363 260 359 258L355 256H256H157L153 258Q149 260 147 263L145 267L144 302Q144 337 145 340Q146 347 153 350ZM336 304V320H256H176V304V288H256H336ZM160 222Q163 223 168 224Q178 224 186 216Q195 206 191 194Q187 181 174 177Q163 174 154 181Q144 188 144 200Q144 216 160 222ZM245 221Q256 227 267 221Q276 216 279 207Q283 192 271 182Q259 172 245 179Q231 186 232 202Q234 215 245 221ZM334 222Q338 224 345 223Q360 223 366 210Q370 202 367 192Q364 183 355 178Q346 174 338 177Q322 182 320 198Q319 214 334 222ZM162 143Q173 146 182 140Q191 133 192 122Q193 102 174 97Q163 94 154 100Q145 107 144 118Q143 138 162 143ZM250 143Q265 147 275 135Q280 128 280 120Q280 102 261 97Q256 95 251 97Q234 101 232 118Q231 138 250 143ZM338 143Q346 145 355 140Q364 136 366 128Q368 124 368 79V35L366 30Q359 15 342 16Q333 17 326 24Q321 30 320 36Q320 43 320 80Q320 123 321 126Q324 139 338 143ZM160 63Q170 66 179 61Q190 55 192 44Q194 33 186 24Q179 17 169 16Q163 16 159 18Q149 22 146 32Q142 42 147 51Q151 60 160 63ZM248 63Q248 63 248 63Q264 68 274 55Q282 47 280 36Q277 24 266 18Q263 16 256 16Q249 17 245 18Q238 22 234 30Q230 38 233 48Q237 59 248 63Z","time-outline":"M241 399Q256 400 269 399Q351 394 407 335Q452 287 462 220Q464 210 464 192Q464 174 462 164Q454 109 421 66Q405 43 382 27Q339 -6 284 -14Q274 -16 256 -16Q238 -16 228 -14Q173 -6 130 27Q107 43 91 66Q58 109 50 164Q48 174 48 192Q48 210 50 220Q58 274 91 318Q107 340 130 357Q181 395 241 399ZM284 366Q278 367 262 368Q245 368 240 367Q212 364 193 356Q149 339 120 303Q90 267 82 219Q81 210 81 192Q81 174 82 165Q89 122 114 88Q139 54 178 34Q214 16 256 16Q298 16 334 34Q372 54 397 88Q422 121 430 164Q431 173 431 192Q431 210 430 219Q420 279 378 319Q338 356 284 366ZM252 335Q252 335 252 335Q258 337 264 334Q269 331 271 324Q272 321 272 257Q272 257 272 192H314Q355 192 359 190Q372 184 367 170Q364 162 355 160Q350 160 301 160Q301 160 252 160L248 162Q244 165 242 168Q242 168 240 171V246Q240 321 241 324Q243 333 252 335Z","build-outline":"M318 414Q340 418 360 414Q389 409 395 401Q401 393 397 384Q396 381 363 348Q330 315 330 313Q328 305 331 300Q332 297 348 282Q363 267 365 266Q371 263 377 266Q380 267 412 300Q445 332 448 334Q451 335 456 334Q468 333 474 315Q487 277 472 233Q463 207 444 187Q425 168 401 161Q383 155 358 155Q339 155 326 158Q307 162 302 159Q299 157 220 72Q142 -13 136 -18Q115 -36 87 -32Q66 -28 51 -13Q36 2 32 23Q28 48 45 70Q47 74 134 154Q221 233 223 236Q226 241 222 256Q217 277 218 300Q218 316 220 325Q230 366 263 391Q286 408 318 414ZM350 383Q341 385 326 383Q298 378 278 362Q259 346 253 322Q246 295 255 257Q258 243 255 232Q252 221 246 213Q243 210 159 133Q75 56 71 51Q63 42 64 30Q65 18 74 9Q82 1 94 0Q105 -1 114 5Q118 8 196 94Q275 179 279 182Q297 197 327 190Q361 183 388 190Q414 197 430 220Q446 242 448 274Q448 286 447 286Q445 287 423 265Q404 246 398 241Q392 236 383 234Q371 231 359 234Q351 236 346 240Q340 245 324 260Q309 276 304 282Q300 287 298 295Q295 307 298 320Q300 328 305 334Q310 340 329 359L353 383ZM90 46Q90 46 90 46Q99 51 107 44Q112 39 112 32Q112 25 107 20Q99 14 90 18Q80 22 80 32Q80 42 90 46Z","settings-outline":"M202 419 207 422 257 421H307L311 419Q321 414 324 405Q325 402 328 378Q332 355 332 352Q332 352 340 348Q347 343 351 341L356 338L380 347Q404 357 411 357Q422 357 429 350Q431 347 453 310Q475 273 478 267Q484 254 474 241Q473 238 452 222L432 206V192V178L451 163Q470 148 474 144Q483 133 479 119Q477 116 456 78Q434 41 431 37Q426 30 417 28Q408 25 379 37Q357 46 356 46Q355 46 348 42Q342 38 337 36Q332 33 332 33Q332 33 328 8Q325 -17 324 -21Q320 -30 310 -35L304 -38H256H208L202 -35Q191 -30 188 -21Q187 -18 184 6Q180 29 180 32Q180 32 176 34Q173 36 164 41L156 46L132 37Q108 27 101 27Q90 27 83 34Q80 37 58 74Q36 112 34 117Q28 131 37 143Q40 146 60 162L80 178V192V206L61 221Q36 240 34 248Q31 257 33 265Q35 268 57 307Q75 339 80 346Q86 353 92 355Q99 358 105 356Q111 355 131 347Q155 338 156 338Q157 338 162 341Q166 344 173 348Q180 351 180 351Q180 351 184 376Q187 401 188 405Q192 414 202 419ZM294 389Q294 390 256 390Q218 390 218 389Q218 388 214 365Q210 336 203 329Q198 325 192 322Q186 318 179 314Q167 306 158 306Q150 305 124 316Q105 323 104 323Q103 323 86 293Q69 263 67 261L66 258L83 244Q101 230 102 229Q103 228 106 224Q112 217 112 192Q112 170 108 164Q105 157 85 142Q68 128 67 127Q66 126 84 93Q103 60 104 60Q104 60 125 68Q153 79 162 78Q168 77 179 70Q185 66 192 62Q198 59 202 55Q208 50 210 44Q211 38 214 19Q218 -4 218 -5Q218 -6 256 -6H294L295 1Q301 41 303 46Q308 56 321 63Q329 67 336 72Q351 81 363 78Q367 77 387 69Q407 61 408 61Q409 61 426 91Q443 121 445 123L446 126L425 143Q404 159 403 161Q398 166 399 177Q400 185 400 198Q400 215 404 222Q407 228 426 242Q444 256 445 257Q446 258 428 291Q409 324 408 324Q408 324 387 316Q366 307 361 306Q349 304 333 314Q326 319 320 322Q305 329 301 343Q301 345 298 366Q294 388 294 389ZM247 271Q260 273 273 270Q295 265 312 248Q329 232 334 209Q336 202 336 191Q336 180 334 175Q329 153 314 137Q299 121 277 115Q233 102 200 136Q184 151 179 172Q176 180 176 192Q176 208 182 222Q193 250 222 264Q234 270 247 271ZM271 237Q271 237 271 237Q257 242 244 238Q224 233 214 214Q204 196 211 176Q220 151 246 146Q271 140 289 158Q300 169 303 183Q306 200 297 216Q288 232 271 237Z","color-palette-outline":"M269 399Q347 404 404 366Q458 330 463 274Q467 235 444 200Q435 188 410 165Q391 148 389 146Q384 136 397 128Q401 126 411 124Q433 120 443 109Q456 96 456 75Q456 56 442 42Q421 21 387 6Q352 -9 310 -15Q300 -16 280 -16Q259 -16 249 -14Q159 -2 104 55Q82 78 68 106Q44 155 49 208Q54 260 86 303Q116 344 166 370Q215 396 269 399ZM305 367Q299 368 286 368Q273 368 268 367Q185 360 128 303Q91 266 82 216Q74 167 96 122Q109 94 133 72Q181 26 255 17Q287 14 315 18Q374 28 413 59Q424 68 424 76Q423 85 418 89Q416 90 404 93Q385 97 375 105Q346 129 360 159Q365 168 389 190Q407 206 414 214Q420 222 426 234Q439 266 424 298Q416 316 400 329Q361 361 305 367ZM218 335Q236 338 247 325Q262 310 254 291Q245 272 224 272Q210 272 200 282Q191 292 192 306Q193 317 200 326Q208 334 218 335ZM322 335Q330 337 339 334Q349 330 355 321Q361 312 360 301Q358 283 342 275Q337 273 328 273Q320 273 315 275Q304 280 299 291Q297 296 297 304Q297 312 299 317Q306 332 322 335ZM138 271Q150 273 160 267Q170 261 174 250Q176 245 176 238Q175 219 157 211Q152 209 144 209Q135 209 131 211Q115 218 112 236Q110 248 118 258Q126 269 138 271ZM142 167Q153 171 164 166Q175 162 180 152Q191 131 174 114Q159 99 140 108Q120 116 120 137Q120 160 142 167ZM245 128Q245 128 245 128Q271 134 290 114Q304 100 304 80Q304 61 290 47Q276 33 256 33Q236 33 222 47Q198 72 214 103Q223 122 245 128Z","backspace-outline":"M144 350Q150 352 280 352Q410 352 415 350Q437 345 446 322L448 316V192V68L446 62Q438 41 416 34L410 32H280H150L144 34Q131 38 124 46Q122 49 78 116Q34 182 32 185Q31 188 31 192Q31 196 32 198Q33 201 78 269Q113 321 121 332Q129 343 136 347Q140 349 144 350ZM107 255 66 192 107 129Q149 67 152 66Q154 64 280 64Q406 64 409 66Q412 67 414 70L416 73V192V311L414 314Q412 317 409 318Q406 320 280 320Q154 320 152 318Q149 317 107 255ZM201 270Q201 270 201 270Q207 273 214 270Q216 269 244 241Q244 241 272 213L299 241Q326 268 330 270Q339 274 346 268Q349 266 351 263Q355 256 351 248Q349 245 322 218Q322 218 294 191L322 163Q350 135 351 133Q354 127 352 120Q348 110 337 110Q332 110 327 114Q322 118 300 140Q300 140 272 168L243 140Q215 111 211 110Q201 108 195 114Q189 121 191 131Q192 134 221 162Q221 162 249 191L221 218Q194 246 192 248Q191 251 191 256Q191 260 192 262Q195 268 201 270Z"};var Pn={expr:"",past:"",memory:0,ans:"",angle:"deg",second:!1},z2=/\B(?=(\d{3})+$)/g,H2=/\B(?=(?:\d\d)*\d{3}$)/g,wg=r=>r.replace(/\d+(\.\d*)?/g,e=>e.replace(/^\d+/,t=>t.replace(Pn.lakh?H2:z2,","))),Ov=r=>{let e=Lf(r||"0",Pn.angle);return e.ok?e.value.replace(/^-/,"\u2212").replace(/,/g,""):null},Uv={sin:"sin(",cos:"cos(",tan:"tan(",lg:"lg(",ln:"ln(","\u221Ax":"\u221A(","(":"(",\u03C0:"\u03C0",e:"e"},Bv={sin:"sin\u207B\xB9(",cos:"cos\u207B\xB9(",tan:"tan\u207B\xB9(",lg:"10^",ln:"e^","1/x":"\u221B("};function Eg(r){let e=Pn,t=e.second,n=()=>{e.past&&(e.expr="")};if(e.second=!1,/^[\d.]$/.test(r)){if(n(),r==="."&&/\.\d*$/.test(e.expr))return;e.expr.length<22&&(e.expr=/[)πe!%]$/.test(e.expr)?Bf(e.expr,r):e.expr+r)}else if(r==="MR"||r==="Ans"){n();let i=r==="MR"?String(e.memory).replace("-","\u2212"):e.ans;i&&e.expr.length+i.length<22&&(e.expr=Bf(e.expr,i))}else if("\xF7\xD7\u2212+".includes(r))e.expr=yg(e.expr,r);else if(r==="2nd"){e.second=!t;return}else if(r==="deg"){e.angle=e.angle==="deg"?"rad":"deg";return}else if(r==="%")/[\d)%]$/.test(e.expr)&&(e.expr+=r);else if(r===")")e.expr.split("(").length>e.expr.split(")").length&&/[\d)πe!%]$/.test(e.expr)&&(e.expr+=r);else if(r==="x\u02B8")e.expr=yg(e.expr,"^");else if(r==="\u221Ax"&&t)e.expr=vg(e.expr,"^2");else if(r==="x!")t?e.expr=vg(e.expr,"^3"):/[\d)]$/.test(e.expr)&&(e.expr+="!");else if(r==="1/x"&&!t)e.expr=bv(e.expr);else if(r==="\xB1")e.expr=/^−?[\d.]+$/.test(e.expr)?e.expr[0]==="\u2212"?e.expr.slice(1):"\u2212"+e.expr:wv(e.expr);else if(r==="AC")e.expr="";else if(r==="\u232B")e.expr=Sv(e.expr);else if(r==="MC")e.memory=0;else if(r==="M+"||r==="M\u2212"){let i=Ov(e.expr);i!==null&&(e.memory+=(r==="M+"?1:-1)*Number(i.replace("\u2212","-")));return}else if(r==="="){let i=Ov(e.expr);if(i===null||!e.expr)return;e.past=e.expr,e.expr=e.ans=i;return}else if(t&&Bv[r]||Uv[r])n(),e.expr.length<22&&(e.expr=Bf(e.expr,t&&Bv[r]||Uv[r]));else return;e.past=""}var Oo=tt.utils.clamp(0,1),Tg={number:[.78,.5],function:[.78,.5],operator:[.78,.62],equals:[.78,.62],mem:[.5,.44],head:[.42,.62],ball:[.4,1],sci:[.66,.29]},Bc=(r,e)=>r[e==="mem"||e==="head"||e==="sci"?"function":e==="ball"?"operator":e];function kv(r,e,t="900 {}px Clay",n=1,i=!1){let s=e?128:256,o=8,a=document.createElement("canvas");a.width=a.height=s*o;let l=a.getContext("2d");l.fillStyle=l.strokeStyle="#fff",l.textAlign="center",l.textBaseline="alphabetic";let c={flask:"flask-outline",time:"time-outline",build:"build-outline",settings:"settings-outline",palette:"color-palette-outline","\u232B":"backspace-outline"};r.forEach((h,f)=>{let d=(f%o+.5)*s,g=(Math.floor(f/o)+.5)*s,_=i&&"\xF7\xD7\u2212+=\xB1".includes(h.label),p=Tg[h.kind][1]*s*(h.kind==="head"?1:n);if(l.save(),l.translate(d,g),h.kind==="ball"){l.scale(s/100,s/100);for(let m of[-11,17])l.beginPath(),l.arc(m,-6,6,0,7),l.fill();l.lineWidth=7,l.lineCap="round",l.beginPath(),l.moveTo(-13,11),l.quadraticCurveTo(3,29,19,11),l.stroke()}else if(c[h.label]){let m=p*(h.label==="\u232B"?1.02:1)/512;l.scale(m,-m),l.translate(-256,-192),l.fill(new Path2D(Fv[c[h.label]]))}else{l.font=(_?"600 {}px Instrument Sans":t).replace("{}",p)+", Clay, sans-serif";let m=l.measureText(h.label);h.label==="x\u02B8"?(l.fillText("x",-p*.16,p*.28),l.font=l.font.replace(/[\d.]+px/,p*.62+"px"),l.fillText("y",p*.24,0)):l.fillText(h.label,0,h.label==="."?p*.33:(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}l.restore()});let u=new br(a);return u.anisotropy=8,{t:u,N:o}}function V2(r){let e=new Ra,t=(s,o,a,l)=>{let c=new ln(new sr(s,o),new yi({color:new Be(l,l,l),side:$n}));c.position.set(...a),c.lookAt(0,0,0),e.add(c)};e.background=new Be(.52,.51,.5),t(9,7,[-6,7,7],4.2),t(3,10,[9,1,3],2.2),t(12,3,[0,9,-4],3),t(12,12,[0,-10,0],.28);let n=new Ka(r),i=n.fromScene(e,.035).texture;return n.dispose(),i}async function zv({canvas:r,stage:e,small:t=!1,base:n="",onProgress:i=()=>{},ready:s=async()=>{}}){let o=new Nf,a=new Mo().loadAsync(n+"models/clay-ao.webp"),[l,c]=await Promise.all([o.loadAsync(n+"models/clay.glb",B=>B.total&&i(B.loaded/B.total)),a,document.fonts.load("900 40px Clay","0123456789").catch(()=>{}),document.fonts.load("800 40px Anybody","worlds").catch(()=>{})]);await s();let u=new Ef({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});u.toneMapping=gc,u.toneMappingExposure=1.02;let h=t||matchMedia("(pointer: coarse)").matches;u.shadowMap.enabled=!h,u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=!0;let f=B=>l.scene.getObjectByName(B),d=new Ra,g=new Mn(26,1,1,60);g.position.z=5/Math.tan(Qa.degToRad(13)),d.environment=V2(u),d.environmentIntensity=.8;let _=new wo("#fff4e6",1.5);_.position.set(-4,6,9),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),_.shadow.radius=5,_.shadow.normalBias=.03,Object.assign(_.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24}),d.add(_);let p=new Nn,m=new Nn,y=new Nn,T=new Nn;d.add(p),p.add(m),m.add(y),y.add(T);let v=B=>new On({shadowSide:Qi,roughness:.52,clearcoat:.35,clearcoatRoughness:.42,...B}),M=gt[0];c.flipY=!1,c.channel=0;let S=(B,ue,A)=>{let w=f(B);return w.material=v({color:ue,...A}),w.castShadow=w.receiveShadow=!0,w.removeFromParent(),T.add(w),w},x=S("body",M.body,{aoMap:c,aoMapIntensity:0}),b={value:0},C=(B,ue)=>{B.onBeforeCompile=A=>{A.uniforms.uSeat=ue,A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSeat;`).replace("#include <color_fragment>",`#include <color_fragment>
float sh = mix(1., texture2D(aoMap, vAoMapUv).r, uSeat); diffuseColor.rgb *= mix(diffuseColor.rgb * .62, vec3(1.), sh);`)},B.customProgramCacheKey=()=>"body"};C(x.material,b);let R=S("frame",M.function[0]),D=S("screen","#ffffff",{roughness:.8,clearcoat:0,specularIntensity:.25,emissive:"#ffffff",emissiveIntensity:.22});D.castShadow=!1,y.add(D);let I=document.createElement("canvas");I.width=h?1050:1735,I.height=Math.round(I.width*Uc.screen[1]/Uc.screen[0]);let N=new br(I);N.colorSpace=qt,N.anisotropy=8,N.flipY=!1,D.material.map=D.material.emissiveMap=N;let F=f("ball"),V=[12,88,164,239,315].map(B=>(B+33-196.5)/100),Q=B=>(35-63.25*B-26.5)/100,k=[["2nd","deg","sin","cos","tan"],["x\u02B8","lg","ln","(",")"],["\u221Ax","AC","\u232B","%","\xF7"],["x!","7","8","9","\xD7"],["1/x","4","5","6","\u2212"],["\u03C0","1","2","3","+"],["\xB1","e","0",".","="]],J=Object.fromEntries(Uc.keys.map(B=>[B.label,B])),q=[];k.forEach((B,ue)=>B.forEach((A,w)=>{J[A]?J[A].sci={x:V[w],y:Q(ue),kind:"AC\u232B%\xB1".includes(A)?"operator":J[A].kind}:q.push({label:A,kind:"sci",x:V[w],y:Q(ue),row:ue+w})}));let P=[...Uc.keys,...q,{label:"face",kind:"ball",x:F.position.x,y:F.position.y,z:F.position.z}],{t:de,N:ve}=kv(P,t),Ge={},$=new Zt,_e=B=>new qi(new Float32Array(B*3),3),we=(B,ue,A,w,U={},ne=["#ffffff",0,.5])=>{B.computeBoundingBox();let j=B.boundingBox.getSize(new W),he=B.boundingBox.min.z,ae=new qi(new Float32Array(A.length*2),2),H=_e(A.length),G=v({color:"#ffffff",...U});B.attributes.aRim||B.setAttribute("aRim",new wt(new Float32Array(B.attributes.position.count),1)),G.onBeforeCompile=ye=>{Object.assign(ye.uniforms,{uLab:{value:w},uFit:{value:new vt(Tg[ue][0],0,he,j.z)},uRim:{value:new Be(ne[0])},uRimM:{value:new Ze(ne[1],ne[2])}}),ye.vertexShader=ye.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTile; attribute vec3 aInk; attribute float aRim; uniform vec4 uFit; varying vec2 vLab; varying vec2 vTile; varying vec3 vInk; varying float vLow; varying float vRim;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vec2 sq = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));      // a key that shrinks keeps its letters in shape
          vLab = position.xy * sq / (uFit.x * max(.6, 1. - 1.72 * (1. - sq.x))) + .5; vTile = aTile; vInk = aInk; vRim = aRim; vLow = (position.z - uFit.z) / uFit.w;`),ye.fragmentShader=ye.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLab; uniform vec3 uRim; uniform vec2 uRimM; varying vec2 vLab; varying vec2 vTile; varying vec3 vInk; varying float vLow; varying float vRim;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, uRimM.y, vRim), 1., a);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= 1. - a;
#endif`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uRimM.x, vRim);`).replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb *= mix(diffuseColor.rgb * .6, vec3(1.), smoothstep(.12, .72, vLow));
          vec2 lab = clamp(vLab, .01, .99);
          float a = texture2D(uLab, vec2((vTile.x + lab.x) / ${ve}., 1. - (vTile.y + 1. - lab.y) / ${ve}.)).a * step(.5, vLow);
          diffuseColor.rgb = mix(mix(diffuseColor.rgb, uRim, vRim), vInk, a);`)},G.customProgramCacheKey=()=>"key";let re=new Is(B,G,A.length);return re.castShadow=re.receiveShadow=!0,re.frustumCulled=!1,re.boundingSphere=new Kn(new W,30),B.setAttribute("aTile",ae),B.setAttribute("aInk",H),A.forEach((ye,L)=>{let ee=P.indexOf(ye);ae.setXY(L,ee%ve,Math.floor(ee/ve))}),re};for(let B of Object.keys(Tg)){let ue=P.filter(U=>U.kind===B),A=f(B==="ball"?"ball":"key_"+(B==="sci"?"function":B)).geometry.clone();B==="sci"&&A.scale(66/85,53/78,.85);let w=Ge[B]=we(A,B,ue,de);T.add(w),ue.forEach((U,ne)=>Object.assign(U,{at:[{mesh:w,i:ne}],z:U.z||0,up:0,down:0,puff:1,tilt:Math.sin(P.indexOf(U)*12.9)*.05,bg:new Be,fg:new Be,size:B==="mem"||B==="head"?.1:.17}))}let Me=0,Y=B=>Oo((Me*1.7-(B.kind==="sci"?.35+B.row*.05:(B.sci?4.2-B.sci.y:0)*.04))/1),ce=(B,ue,A,w)=>{let U=B.sci&&B.sci.kind!==B.kind?B.sci.kind:null,ne=U?Y(B):0,j=(G,re)=>{G.set(Bc(ue,B.kind)[re]).lerp(be.set(Bc(A,B.kind)[re]),w),ne&&G.lerp(Xe.set(Bc(ue,U)[re]).lerp(be.set(Bc(A,U)[re]),w),ne)};j(B.bg,0),j(B.fg,1);let{mesh:he,i:ae}=B.at[0],H=he.geometry.attributes.aInk;he.setColorAt(ae,B.bg),he.instanceColor.needsUpdate=!0,H.setXYZ(ae,B.fg.r,B.fg.g,B.fg.b),H.needsUpdate=!0},Xe=new Be,be=new Be;P.forEach(B=>ce(B,M,M,0));let ze=B=>{let ue=()=>{let j=document.createElement("canvas");return j.width=2048,j.height=512,j.getContext("2d")},A=(j,he=0,ae=0)=>{j.font="900 100px Anybody, sans-serif",j.textAlign="center",j.textBaseline="middle";let H=1860/j.measureText("Calcavista").width;j.setTransform(H,0,0,H,1024+he,256+ae),j.fillText("Calcavista",0,0),j.resetTransform()},w=(j,he,ae,H,G)=>{let re=ue();return G?(re.fillStyle=j,A(re,he,ae),re.globalCompositeOperation="destination-out",A(re),re.canvas):(re.fillStyle=j,re.fillRect(0,0,2048,512),re.globalCompositeOperation="destination-out",re.filter=`blur(${H}px)`,A(re,he,ae),re.filter="none",re.globalCompositeOperation="destination-in",A(re),re.canvas)},U=ue();U.fillStyle=B?"rgba(178,178,178,.88)":"rgba(158,158,158,.88)",A(U),U.drawImage(w(B?"rgba(0,0,0,.95)":"rgba(0,0,0,.62)",15,-15,7),0,0),U.drawImage(w(B?"rgba(255,255,255,.5)":"rgba(255,255,255,.45)",-6,6,2),0,0),U.drawImage(w(B?"rgba(255,255,255,.55)":"rgba(255,255,255,.95)",5,-5,0,!0),0,0);let ne=new br(U.canvas);return ne.colorSpace=qt,ne.anisotropy=8,u.initTexture(ne),ne},De=[ze(!1),ze(!0)],Ee=new ln(new sr(7.6,1.9),new yi({transparent:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Ee.position.z=-.745,Ee.rotation.set(0,Math.PI,-Math.PI/2),y.add(Ee);let nt=B=>{let{r:ue,g:A,b:w}=Xe.set(B),U=.2126*ue+.7152*A+.0722*w<.18;Ee.material.map=De[+U],Ee.material.color.copy(Xe),U&&Ee.material.color.multiplyScalar(.62/Math.max(ue,A,w)).lerp(Xe.set("#fff"),.22)};nt(M.body);let Qe=document.createElement("canvas");Qe.width=256,Qe.height=298;let Z=Qe.getContext("2d");Z.filter="blur(18px)",Z.fillStyle="#000",Z.beginPath(),Z.roundRect(88,63,80,171,18),Z.fill();let Ye=new ln(new sr(12.9,15),new yi({map:new br(Qe),transparent:!0,depthWrite:!1,opacity:0,color:"#1a1310"}));Ye.position.set(.7,-.75,-2.2),Ye.renderOrder=-1,p.add(Ye);let Le={sun:_,renderer:u,scene:d,camera:g,pose:p,sway:m,model:y,body:x,frame:R,screen:D,keys:P,seat:b,shadow:Ye,dirty:!0,name:M.name},rt=M;Le.drawFace=()=>{let B=I.getContext("2d"),ue=1050,A=ue*I.height/I.width,w=Le.world?Pt[Le.world-1]:null,U=w||rt,ne=w?`400 {}px W-${w.id}`:"900 {}px Clay",j=w?w.scale:1;B.save(),B.scale(I.width/ue,I.width/ue),B.fillStyle=Le.lit?Le.lit.face:U.face,B.fillRect(0,0,ue,A);let he=H=>{B.font=ne.replace("{}",H)+", Clay, sans-serif"},ae=(H,G,re)=>{G*=j,he(G);let ye=B.measureText(H).width;ye>re&&he(G*re/ye)};if(Le.count){let H=ue/347,G=Le.count*H;B.textAlign="center",B.fillStyle=Le.lit?Le.lit.text:U.text,B.font=`900 ${G}px Clay, sans-serif`,B.fillText(String(zt.length),ue/2,A/2+G*.2),B.font=`800 ${G*.13}px Anybody, sans-serif`,B.fillText("worlds",ue/2,A/2+G*.42)}else{B.textAlign="right";let H=wg(Pn.expr)||"0";Pn.past&&(ae(wg(Pn.past)+" =",74,ue-140),B.fillStyle=U.soft,B.fillText(wg(Pn.past)+" =",ue-66,A-250)),ae(H,190,ue-130),B.fillStyle=U.text,B.fillText(H,ue-62,A-84);let G=[Me>.4&&Pn.angle.toUpperCase(),Pn.memory&&"M",Me>.4&&Pn.second&&"2nd"].filter(Boolean).join("  ");G&&(B.textAlign="left",he(46),B.fillStyle=U.soft,B.fillText(G,118,108))}B.restore(),N.needsUpdate=!0};let Ve=P.find(B=>B.kind==="equals"),Mt=B=>Math.hypot(B.x-Ve.x,B.y-Ve.y),Lt=Math.max(...P.map(Mt)),z=0,mt=0;Le.wear=B=>{if(Math.abs(B-z)<5e-4&&Me===mt)return;z=B,mt=Me;let ue=Math.floor(B+1e-6),A=Math.max(0,B-ue),w=gt[ue%gt.length],U=gt[(ue+1)%gt.length],ne=ae=>tt.utils.clamp(0,1,(A*1.35-ae/Lt)/.35),j=(ae,H,G,re)=>ae.material.color.set(H).lerp(be.set(G),re);P.forEach(ae=>{let H=ne(Mt(ae));ce(ae,w,U,H),ae.up=Math.sin(H*Math.PI)*.16}),j(x,w.body,U.body,A),j(R,w.function[0],U.function[0],ne(Lt*.75));let he=A>.6?U:w;rt!==he&&(rt=he,Le.world||nt(he.body),Le.drawFace()),Le.dirty=!0},Le.morph=B=>{if(B===Me)return;let ue=B>.4!=Me>.4;Me=B,Le.wear(z),ue&&Le.drawFace(),Le.dirty=!0};let it=[T],qe=c.clone(),xe=new ci(8,8);qe.channel=1,Le.world=0,Le.addWorld=async B=>{await new FontFace("W-"+B.id,`url(${n}fonts/w-${B.id}.woff2)`).load().then(G=>document.fonts.add(G)).catch(()=>{});let ue=new Nn,A=Pt.indexOf(B)+1,w=P.filter(G=>G.kind!=="ball"&&G.kind!=="sci"),U=(G,re,ye,L)=>{let ee=v({clearcoat:0,...re}),le=L?new Is(G,ee,L):new ln(G,ee);return le.position.set(...ye),le.castShadow=le.receiveShadow=!0,le.frustumCulled=!1,ue.add(le),le},ne=Nv[B.id](B.colors,U),[j,he]=ne.body,ae=new ln(j,v({color:B.colors.background,clearcoat:0,aoMap:qe,aoMapIntensity:1,...he}));C(ae.material,{value:.8}),ae.castShadow=ae.receiveShadow=!0,ue.add(ae),ne.extra(ue,w);let{t:H}=kv(w,t,`400 {}px W-${B.id}`,ne.label,B.plain);for(let G of Object.keys(ne.keys)){let re=w.filter(L=>L.kind===G),ye=we(ne.keys[G],G,re,H,ne.key,ne.rim);re.forEach((L,ee)=>{L.at[A]={mesh:ye,i:ee};let[le,me]=Bc(B,G);ye.setColorAt(ee,be.set(le)),be.set(me),ye.geometry.attributes.aInk.setXYZ(ee,be.r,be.g,be.b);let Se=w.indexOf(L);ye.geometry.attributes.aTile.setXY(ee,Se%ve,Math.floor(Se/ve))}),ue.add(ye)}await u.compileAsync(ue,g,d),y.add(ue),it[A]=ue,it.forEach(G=>{G.visible=G===ue}),u.setRenderTarget(xe),u.render(d,g),u.setRenderTarget(null),it.forEach((G,re)=>{G.visible=re===Le.world}),Le.dirty=!0,xt===A&&Le.wearWorld(A)};let xt=0;return Le.wearWorld=B=>{xt=B;let ue=it[B]?B:0;ue!==Le.world&&(it.forEach((A,w)=>{A.visible=w===ue}),Le.world=ue,nt(ue?Pt[ue-1].colors.background:rt.body),Le.drawFace(),Le.dirty=!0)},Le.press=(B,ue)=>{let A=P.find(w=>w.label===B);A&&(tt.killTweensOf(A,"down"),tt.to(A,{down:1,duration:.07,ease:"power2.out",onUpdate:()=>{Le.dirty=!0}}),tt.to(A,{down:0,duration:ue?.22:.34,delay:.1,ease:"power3.out",onUpdate:()=>{Le.dirty=!0}}))},Le.place=()=>{P.forEach(B=>{let ue=B.at[Le.world];if(!ue)return;let A=B.kind==="sci"||B.sci?Y(B):0,w=A*A*(3-2*A),U=B.sci||B,ne=1+(66/85-1)*w,j=1+(53/78-1)*w,he=B.x+(U.x-B.x)*w,ae=B.y+(U.y-B.y)*w;B.kind==="sci"&&(ne=j=A&&tt.parseEase("back.out(1.8)")(A)),$.position.set(he,ae,B.z+B.up-B.down*B.size),$.rotation.set(0,0,B.kind==="ball"||Le.world?0:B.tilt),$.scale.set(ne*(1+B.down*.05),j*(1+B.down*.05),(1-B.down*.18)*B.puff),ne||$.scale.setScalar(0),$.updateMatrix(),ue.mesh.setMatrixAt(ue.i,$.matrix),ue.mesh.instanceMatrix.needsUpdate=!0})},Le.size=()=>{let B=e.clientWidth,ue=e.clientHeight;u.setPixelRatio(Math.min(devicePixelRatio,h?1.75:2)),u.setSize(B,ue,!1),g.aspect=B/ue,g.updateProjectionMatrix(),Le.dirty=!0},Le.drawFace(),Le.size(),Le.place(),await u.compileAsync(d,g),u.render(d,g),Le}function Hv(r,e){let t=new pc,n=new Ze;return i=>{let s=e.getBoundingClientRect();n.set((i.clientX-s.left)/s.width*2-1,1-(i.clientY-s.top)/s.height*2),t.setFromCamera(n,r.camera);let o=t.intersectObjects(r.model.children.filter(a=>a.visible),!0)[0];return o&&o.instanceId!==void 0?r.keys.find(a=>a.at[r.world]?.mesh===o.object&&a.at[r.world].i===o.instanceId):null}}var Vv={Enter:"=","=":"=","*":"\xD7",x:"\xD7","/":"\xF7","-":"\u2212","+":"+",Backspace:"\u232B","%":"%",".":"."};tt.registerPlugin(et);et.config({ignoreMobileResize:!0});var jt=r=>document.querySelector(r),ls=document.documentElement,Vs=matchMedia("(prefers-reduced-motion: reduce)").matches,zc=matchMedia("(max-width: 767.98px), (max-aspect-ratio: 1/1)"),mn=jt(".stage"),nl=jt(".calc"),Hs=jt(".plan"),Xv=()=>{history.replaceState(null,"",location.pathname+location.search),history.scrollRestoration="manual"};location.hash&&performance.getEntriesByType("navigation")[0]?.type==="reload"&&Xv();location.hash||(history.scrollRestoration="manual");addEventListener("hashchange",()=>setTimeout(Xv));var Nr=jt(".topbar"),Pg=jt(".menu-btn"),qv=0,Gf=r=>{qv=scrollY,Nr.classList.toggle("open",r),Pg.setAttribute("aria-expanded",r),dispatchEvent(new Event("scroll"))};Pg.addEventListener("click",()=>Gf(!Nr.classList.contains("open")));Nr.querySelector("nav").addEventListener("click",()=>Gf(!1));addEventListener("keydown",r=>{r.key==="Escape"&&Nr.classList.contains("open")&&(Gf(!1),Pg.focus())});F_(r=>{ls.dataset.theme=r;try{localStorage.setItem("calcavista-theme",r)}catch{}dispatchEvent(new Event("retint"))});O_();var G2=rp(jt(".word"),mn),W2=document.querySelectorAll(".home, .wall, .nothing, .end"),Cg=()=>{let r=[...W2].find(e=>{let t=e.getBoundingClientRect();return t.top<36&&t.bottom>36});if(Nr.classList.toggle("over",!!r),r){let e=getComputedStyle(r);Nr.style.setProperty("--at-ground",e.backgroundColor),Nr.style.setProperty("--at-ink",e.color)}};addEventListener("scroll",()=>{Cg(),Nr.classList.contains("open")&&Math.abs(scrollY-qv)>160&&Gf(!1)},{passive:!0});addEventListener("retint",()=>{Cg(),setTimeout(Cg,400)});var Gv=()=>{let r=mn.clientHeight,e=zc.matches,t=jt(".hero-foot").offsetTop-4,n=e?jt(".word-l").getBoundingClientRect().bottom-mn.getBoundingClientRect().top-6:Nr.offsetHeight+6,i=Math.min((t-n)/r*10/9.45,mn.clientWidth/r*10/5.6,.9);return{x:e?0:.2,y:(.5-(n+t)/2/r)*10+.12,rx:e?-.16:-.22,ry:e?-.27:-.3,rz:e?.08:.17,s:i}},Wv=()=>{let r=mn.clientHeight,e=mn.clientWidth;if(!zc.matches)return{x:0,y:0,s:1.02};let t=jt(".themes").offsetHeight+84;return{x:0,y:(.5-(t+r)/2/r)*10,s:Math.min((r-t-24)/r*10/9,e/r*10/5.2)}},kc=tt.utils.interpolate;function Ag(){ls.classList.remove("intro")}function Rg(){ls.classList.remove("veiled")}async function X2(){let r={n:1},e=Hs.querySelector(".count"),t=Hs.querySelector(".name"),n=0,i=0,s=()=>{let Y=performance.now(),ce=Math.round(r.n);ce<zt.length&&Y<n||(n=Y+45,e.textContent=ce,ce>=zt.length?t.textContent="worlds":Y>i&&(t.textContent=zt[ce-1],i=Y+130))},o=(Y,ce,Xe="none")=>new Promise(be=>{tt.to(r,{n:Y,duration:ce,ease:Xe,overwrite:!0,onUpdate:s,onComplete:be})}),a;try{Vs||o(14,.6),a=await zv({canvas:nl,stage:mn,small:zc.matches,onProgress:Y=>{Vs||o(14+Y*36,.8)},ready:async()=>{Vs||(await o(zt.length,Math.max(.45,(1-r.n/zt.length)*1.5),"power1.out"),Hs.classList.add("hold"),await new Promise(Y=>setTimeout(Y,120)))}})}catch(Y){console.warn("3D is off:",Y.message),mn.classList.add("flat"),Ag(),Rg();return}let l=Gv(),c=Wv(),u={fit:0,world:0,sci:0,near:0,pull:1,rx:-.3,ry:0,rz:0};/[?&]debug/.test(location.search)&&(window.__calc=a);let h={on:Vs?0:1,px:0,py:0,tx:0,ty:0},f=new W(0,2.175,0),d=new W,g=new rr,_=1,p=1,m=()=>{let Y=u.near,ce={};for(let Ee of["x","y","s"])ce[Ee]=kc(l[Ee],c[Ee],Y);for(let Ee of["rx","ry","rz"])ce[Ee]=kc(l[Ee],u[Ee],Y);let Xe=Math.floor(u.world+1e-6),be=Math.max(0,u.world-Xe),ze=be*be*(3-2*be),De=ze*Math.PI*2*(Xe%2?-1:1);if(zc.matches||(ce.x+=(Vf[Xe]+((Vf[Xe+1]||0)-Vf[Xe])*ze)*mn.clientWidth/mn.clientHeight*10),zc.matches&&(ce.s*=1-.05*u.fit-.06*Oo(u.world),ce.y-=.26*Oo(u.world)),ce.s*=1-.14*Math.sin(Math.PI*ze),ce.ry+=De,a.shadow.scale.x=Math.max(.35,Math.abs(Math.cos(De))),u.pull<1){let Ee=u.pull,nt=Oo((Ee-.3)/.7),Qe=d.copy(f).applyEuler(g.set(ce.rx,ce.ry,ce.rz)).multiplyScalar(ce.s),Z=(ce.x+Qe.x)*Ee,Ye=(ce.y+Qe.y)*Ee,Le=Qe.z*Ee,rt=_*(ce.s/_)**Ee;tt.set(Hs,{scale:p*rt/_,x:Z*mn.clientHeight/10,y:-Ye*mn.clientHeight/10}),ce.rx*=nt,ce.ry*=nt,ce.rz*=nt,ce.s=rt,d.copy(f).applyEuler(g.set(ce.rx,ce.ry,ce.rz)).multiplyScalar(rt),a.pose.position.set(Z-d.x,Ye-d.y,Le-d.z)}else a.pose.position.set(ce.x,ce.y,0);a.pose.scale.setScalar(ce.s),a.sway.rotation.set(ce.rx+h.py,ce.ry+h.px,ce.rz)},y=()=>{a.shadow.visible=T||getComputedStyle(ls).colorScheme!=="dark",a.dirty=!0},T=!1;y(),addEventListener("retint",y),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",y);let v=!0,M=!1;new IntersectionObserver(([Y])=>{v=Y.isIntersecting}).observe(mn),tt.ticker.add(Y=>{!v||document.hidden||(h.on&&(h.px+=(h.tx+Math.sin(Y*.7)*.025-h.px)*.07,h.py+=(h.ty+Math.cos(Y*.9)*.02-h.py)*.07,a.model.position.y=Math.sin(Y*1.1)*.06,a.dirty=!0),a.dirty&&(a.dirty=!1,m(),a.place(),a.renderer.shadowMap.needsUpdate=M=!M,a.renderer.render(a.scene,a.camera)))}),addEventListener("resize",()=>{a.size(),l=Gv(),c=Wv()}),!Vs&&matchMedia("(hover: hover) and (pointer: fine)").matches&&mn.addEventListener("pointermove",Y=>{h.tx=(Y.clientX/innerWidth-.5)*.3,h.ty=(Y.clientY/innerHeight-.5)*.18});let S=null,x={scroll:0},b={n:0},C=jt(".roll");C.innerHTML=[...gt,gt[0]].map(Y=>`<span>${Y.name}</span>`).join("");let R=()=>{let Y=x.scroll+b.n,ce=gt.length,Xe=Math.floor(Y+1e-6),be=Math.max(0,Y-Xe);a.wear(Y),C.style.transform=`translateY(${-(Xe%ce+tt.parseEase("power3.inOut")(be))*100/(ce+1)}%)`,F.textContent=gt[Math.round(Y)%ce].name,N()},D={t:0,w:0},I=[mn,Nr],N=()=>{let Y=D.t>.001&&scrollY<jt(".hero").offsetHeight-80;if(Y!==T&&(T=Y,y(),!Y))for(let Ve of I)for(let Mt of["--ground","--ink","--soft","background-color","background-image","color"])Ve.style.removeProperty(Mt);if(!Y)return;let ce=x.scroll+b.n,Xe=gt.length,be=Math.floor(ce+1e-6),ze=ce-be,De=getComputedStyle(ls),Ee=Ve=>Oo((Ve-.42)/.16),nt=Ve=>Ve.equals,Qe=nt(gt[be%Xe]),Z=nt(gt[(be+1)%Xe]),Ye=gt[Math.round(ce)%Xe].function,Le=kc(Qe[0],Z[0],Ee(ze)),rt=(ze>.5?Z:Qe)[1];if(D.t<1&&(Le=kc(De.getPropertyValue("--ground").trim(),Le,Ee(D.t)),D.t<.5&&(rt=De.getPropertyValue("--ink").trim())),D.w>0){let Ve=it=>it<1?[Le,rt]:it>Pt.length?Ye:Pt[it-1].page,Mt=Math.floor(D.w+1e-6),Lt=Math.max(0,D.w-Mt),z=Ve(Mt),mt=Ve(Math.min(Mt+1,Pt.length+1));Le=kc(z[0],mt[0],Ee(Lt)),rt=(Lt>.5?mt:z)[1]}for(let Ve of I)Ve.style.setProperty("--ground",Le),Ve.style.setProperty("--ink",rt),Ve.style.setProperty("--soft",rt),Ve.style.color=rt;mn.style.backgroundColor=Le,mn.style.backgroundImage="none"};addEventListener("scroll",()=>N(),{passive:!0});let F=jt(".look-name"),V=(Y,ce)=>{a.press(Y,!0),Eg(Y),!ce&&!u.world&&(Y==="="||Y==="palette")&&tt.to(b,{n:Math.floor(b.n+1e-6)+1,duration:1.1,ease:"power1.inOut",overwrite:!0,onUpdate:R}),a.drawFace(),a.dirty=!0},Q=Hv(a,nl),k=()=>{a.count=0,S&&(S.kill(),S=null,Pn.expr=Pn.past="")};if(nl.addEventListener("click",Y=>{let ce=Q(Y);ce&&!ls.classList.contains("intro")&&(k(),V(ce.label))}),nl.addEventListener("pointermove",Y=>{nl.style.cursor=Q(Y)?"pointer":""}),addEventListener("keydown",Y=>{let ce=/^\d$/.test(Y.key)?Y.key:Vv[Y.key];!ce||Y.ctrlKey||Y.metaKey||Y.altKey||!v||ls.classList.contains("intro")||document.activeElement!==document.body&&document.activeElement!==nl||(Y.preventDefault(),k(),V(ce))}),Vs){a.seat.value=1,a.body.material.aoMapIntensity=1,a.shadow.material.opacity=.3,Pn.expr="10200",Pn.past="850\xD712",a.drawFace();for(let Y of[.2,.6])tt.delayedCall(Y,()=>{a.dirty=!0});Ag(),Rg();return}let J=getComputedStyle(ls),q=J.getPropertyValue("--ground").trim(),P=J.getPropertyValue("--ink").trim(),de=jt(".cover"),ve=parseFloat(Hs.style.fontSize);p=new DOMMatrix(getComputedStyle(Hs).transform).a,_=Math.max(mn.clientWidth/347,mn.clientHeight/219)*1.04*p*1e3/mn.clientHeight,u.pull=0,a.screen.geometry.computeBoundingBox(),f.z=a.screen.position.z+a.screen.geometry.boundingBox.max.z,h.on=0,a.count=ve,a.lit={face:q,text:P},a.drawFace(),a.dirty=!0,a.seat.value=1,a.body.material.aoMapIntensity=1,a.keys.forEach(Y=>{Y.puff=.01}),a.sun.shadow.intensity=0,Hs.classList.remove("hold");let $={v:0},_e=tt.utils.interpolate(q,gt[0].face),we=tt.utils.interpolate(P,gt[0].text),Me=tt.timeline({onUpdate(){a.dirty=!0},onComplete(){h.on=1}});Me.to(u,{pull:1,duration:1.9,ease:"power3.inOut"},0).to(de,{opacity:0,duration:.3,ease:"none"},.05).to(Hs,{opacity:0,duration:.2,ease:"none"},.6).to($,{v:1,duration:.09,ease:"none",onUpdate(){a.lit=$.v<1?{face:_e($.v),text:we($.v)}:null,a.drawFace()}},.86).fromTo(".word",{scale:1.3},{scale:1,duration:1.9,ease:"power3.inOut",clearProps:"transform"},0).to(a.sun.shadow,{intensity:1,duration:.5},1.2).to(a.shadow.material,{opacity:.3,duration:.7},1),a.keys.forEach(Y=>Me.to(Y,{puff:1,duration:.6,ease:"back.out(2.6)"},.85+(Y.x+2+(4.2-Y.y))*.06)),Me.add(Ag,1.45).fromTo(".topbar",{yPercent:-100},{yPercent:0,duration:.7,ease:"expo.out",clearProps:"transform"},1.45).add(G2,1.5).from(uo(jt(".hero-foot h1")),{yPercent:115,rotation:6,duration:.9,stagger:.07,ease:"expo.out"},1.55).fromTo(".hero-foot > *",{y:46,autoAlpha:0},{y:0,autoAlpha:1,duration:.75,stagger:.07,ease:"expo.out",clearProps:"all"},1.5).add(()=>{Rg(),S=tt.timeline({delay:.7,onStart(){a.count=0}}),[..."850\xD712="].forEach((Y,ce)=>S.add(()=>V(Y,!0),ce*.26+(Y==="="?.35:0))),S.add(()=>{S=null}),Q2({calc:a,view:u,theme:x,dress:R,film:D,page:N})},2.5)}var Vf=[0,.23,-.2,.2,-.2,.2,-.2,0],q2=[[-.42,-.24,.07],[.42,-.34,-.07],[-.3,-.5,.03],[.5,-.2,-.1],[0,-.3,0]];async function Q2({calc:r,view:e,theme:t,dress:n,film:i,page:s}){if(ls.classList.add("live"),matchMedia("(pointer: fine)").matches){let v=new D_({anchors:!0});v.on("scroll",et.update),tt.ticker.add(M=>v.raf(M*1e3)),tt.ticker.lagSmoothing(0)}let o=tt.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:".hero",start:"top top",end:"bottom bottom",scrub:.5},onUpdate(){r.dirty=!0}});o.fromTo(".word-l",{xPercent:0},{xPercent:-130,duration:.72,ease:"power1.in"},0).fromTo(".word-r",{xPercent:0},{xPercent:130,duration:.72,ease:"power1.in"},0).fromTo(".hero-foot",{y:0,autoAlpha:1},{y:-60,autoAlpha:0,duration:.3},0).to(e,{near:1,duration:1,ease:"power2.inOut"},0).fromTo(".themes > *",{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:.3,stagger:.06,ease:"power2.out"},.78),q2.forEach(([v,M,S],x)=>{let b=1.1+x*.85;o.to(e,{ry:v,rx:M,rz:S,duration:.8,ease:"sine.inOut"},b).to(t,{scroll:x+1,duration:.6,onUpdate:n},b+.05)}),o.to(i,{t:1,duration:.6,onUpdate:s},1.15).to(e,{fit:1,duration:.6},1.15);let a=5.6,l=1.3,c=tt.utils.toArray(".world"),u=a+c.length*l,h=(v,M)=>o.fromTo(v,{autoAlpha:0,y:60},{autoAlpha:1,y:0,duration:.25,stagger:.05,ease:"power2.out"},M);o.to(".themes > *",{autoAlpha:0,y:-50,duration:.25,ease:"power1.in"},a-.12),[...c,null].forEach((v,M)=>{let S=a+M*l,x=(Vf[M+1]>0?-1:1)*.34;o.to(e,{world:M+1,duration:.85,onUpdate:()=>r.wearWorld(Math.round(e.world)>c.length?0:Math.round(e.world))},S).to(i,{w:M+1,duration:.85,onUpdate:s},S).to(e,{ry:x,rx:-.26,rz:x*-.2,duration:.85,ease:"sine.inOut"},S),v&&(h(v.children,S+.55),o.fromTo(uo(v.querySelector("h3"),!0),{yPercent:70,rotationX:-80,rotation:b=>b%2?9:-9},{yPercent:0,rotationX:0,rotation:0,duration:.24,stagger:{amount:.16},ease:"back.out(1.6)"},S+.55),o.to(v.children,{autoAlpha:0,y:-50,duration:.2,ease:"power1.in"},S+l))}),o.set(t,{scroll:gt.length,onUpdate:n},a+1.5);let f=u+.75,d=["sin","3","0",")","\xD7","\u221Ax","1","4","4",")","="],g={n:0};h(".sci > *",u+.6),o.fromTo(uo(jt(".sci h2")),{yPercent:110},{yPercent:0,duration:.3,stagger:.035,ease:"power3.out"},u+.6),o.to(e,{sci:1,duration:1.1,onUpdate:()=>r.morph(e.sci)},f).to(r.seat,{value:.25,duration:.5},f).to(g,{n:d.length,duration:1.2,onUpdate:()=>p(Math.round(g.n))},f+1.05).to({},{duration:.6});let _=0,p=v=>{if(v===_)return;let M=v>_;_=v,Object.assign(Pn,{expr:"",past:"",second:!1,angle:"deg"}),v?d.slice(0,v).forEach(Eg):(Pn.expr="10200",Pn.past="850\xD712"),M&&r.press(d[v-1],!0),r.drawFace(),r.dirty=!0},m=o.duration();for(let[v,M]of[["themes",1.12],["worlds",a+1.05],["scientific",f+1.15]]){let S=document.querySelector(`[data-mark=${v}]`);document.querySelectorAll("#"+v).forEach(x=>x.removeAttribute("id")),S.style.top=`calc((100% - 100svh) * ${M/m})`,S.id=v}et.refresh(),dispatchEvent(new Event("resize")),location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView();let y=-1e9;addEventListener("scroll",()=>{y=performance.now()},{passive:!0});let T=v=>new Promise(M=>setTimeout(M,v));for(let v of Pt){do await T(120);while(performance.now()-y<350&&o.scrollTrigger.progress<.24);await r.addWorld(v)}}{let r=jt(".tools"),e=[...r.querySelectorAll("li")],t=U_(r);r.classList.add("live-phone");let n=s=>{s.classList.contains("on")&&r.style.length||(e.forEach(o=>o.classList.toggle("on",o===s)),r.style.setProperty("--plate",s.dataset.bg),t(s,e.indexOf(s)))},i=new IntersectionObserver(s=>s.forEach(o=>{o.isIntersecting&&n(o.target)}),{rootMargin:"-49% 0px -49% 0px"});e.forEach(s=>{i.observe(s),s.addEventListener("pointerenter",o=>{o.pointerType==="mouse"&&n(s)})}),n(e[0])}X2();{let r=jt(".explore"),e=r.querySelector(".dial"),t=[...r.querySelectorAll(".sum button")],n=14,i=[...r.querySelectorAll(".group")],s=["45000","12"],o=[0,0],a=1,l=!1,c=!1,u=(m,y)=>m.replace(/^(−?)(\d+)/,(T,v,M)=>v+M.replace(y?/\B(?=(?:\d\d)*\d{3}$)/g:/\B(?=(?:\d{3})+$)/g,",")),h=m=>(o[m]?fv(s[m],o[m]):s[m]).replace(/,/g,""),f=(m=0)=>{let[y,T]=[h(0),h(1)],v=Lf(`${y}\xD7${T}`),M=v.value.replace(/,/g,"").replace(/^-/,"\u2212"),S=u(M,l);t.forEach((x,b)=>{let C=u(b?T:y,l);x.textContent=C,x.setAttribute("aria-label","Change "+C),x.setAttribute("aria-pressed",b===a)}),r.querySelector(".answer").textContent="= "+S,r.style.setProperty("--sum",(t[0].textContent+t[1].textContent).length+2),r.style.setProperty("--ans",S.length+2),r.querySelector(".words").textContent=Df(M,l)||"",r.querySelector(".facts").innerHTML=hv(v.exact,l).filter(x=>x.label!=="In words").slice(0,4).map(x=>`<div><dt>${x.label}</dt><dd>${x.value}</dd></div>`).join(""),i.forEach((x,b)=>{x.textContent=u(M,!!b),x.setAttribute("aria-pressed",l===!!b)}),e.style.setProperty("--x",m-o[a]*n+"px"),e.setAttribute("aria-valuenow",a?T:y),e.setAttribute("aria-valuetext",u(a?T:y,l)),jt(".w-display span").textContent=`${u(y,l)}\xD7${u(T,l)}`,jt(".w-display b").textContent=S,jt(".widget").style.setProperty("--n",S.length)},d=(m,y)=>{let T=o[a];m<T&&h(a)==="0"||(o[a]=m,h(a).length>7&&(o[a]=T),f(y))},g=m=>{a=m,c=!0,f()};t.forEach((m,y)=>m.addEventListener("click",()=>g(y))),i.forEach((m,y)=>m.addEventListener("click",()=>{l=!!y,f()})),r.querySelectorAll(".tape button").forEach(m=>m.addEventListener("click",()=>{c=!0,s[a]=m.dataset.v,o[a]=0,f()}));for(let[m,y]of[[".less",-1],[".more",1]])r.querySelector(m).addEventListener("click",()=>{c=!0,d(o[a]+y)});let _=null;e.addEventListener("pointerdown",m=>{c=!0,_={x:m.clientX,k:o[a]},e.setPointerCapture(m.pointerId)}),e.addEventListener("pointermove",m=>{if(!_)return;let y=m.clientX-_.x,T=Math.round(-y/n);d(_.k+T,y+T*n)});for(let m of["pointerup","pointercancel"])e.addEventListener(m,()=>{_&&(_=null,f())});e.addEventListener("keydown",m=>{let y={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[m.key];y&&(m.preventDefault(),c=!0,d(o[a]+y))});let p=()=>{if(c)return;let m=r.querySelector(".pocket").getBoundingClientRect().top/innerHeight,y=Math.round(-7*Oo((m-.42)/.5));y!==o[1]&&d(y)};f(),matchMedia("(prefers-reduced-motion: reduce)").matches||new IntersectionObserver(([m])=>{(m.isIntersecting?addEventListener:removeEventListener)("scroll",p,{passive:!0}),p()},{rootMargin:"20%"}).observe(r)}var as=jt(".opened");function Qv(r,e,t,n){let i=r.getBoundingClientRect(),s=as.querySelector("img"),o=as.querySelector("p");s.src=e,s.alt=t,o.textContent=n?n+".":"",n&&o.prepend(Object.assign(document.createElement("b"),{textContent:t})),as.classList.toggle("world-card",!!n),as.style.setProperty("--ox",i.x+i.width/2-innerWidth/2+"px"),as.style.setProperty("--oy",i.y+i.height/2-innerHeight/2+"px"),as.showModal()}as.addEventListener("click",r=>{r.target===as&&as.close()});{let r=jt(".home"),e=[...r.querySelectorAll(".wear button")],t=n=>{e.forEach(i=>i.setAttribute("aria-pressed",i===n));for(let i of n.style)i.startsWith("--")&&r.style.setProperty(i,n.style.getPropertyValue(i))};e.forEach(n=>n.addEventListener("click",()=>t(n))),t(e[0]),r.querySelectorAll("[data-tool]").forEach(n=>n.addEventListener("click",()=>{let i=document.querySelector(`.shelf img[src$="/${n.dataset.tool}.webp"]`);Qv(n,i.src,i.alt)}))}{let r=jt(".wall"),e=r.querySelector(".cards"),t=[...e.children],n=r.querySelector(".which"),i=o=>{n.firstElementChild.textContent=o.ariaLabel,n.lastElementChild.textContent=o.dataset.line},s=()=>{let o=e.offsetWidth/2,a=e.offsetHeight/2,l=c=>Math.hypot(c.offsetLeft+c.offsetWidth/2-o,c.offsetTop+c.offsetHeight/2-a);return t.reduce((c,u)=>l(u)<l(c)-1?u:c)};if(i(s()),t.forEach((o,a)=>{o.tabIndex=a?-1:0,o.addEventListener("pointerenter",()=>i(o)),o.addEventListener("focus",()=>i(o)),o.addEventListener("click",()=>Qv(o,o.firstElementChild.src,o.ariaLabel,o.dataset.line))}),e.addEventListener("keydown",o=>{let a=t.indexOf(document.activeElement),l=t[a],c={ArrowUp:-1,ArrowDown:1}[o.key],u=t[a+({ArrowLeft:-1,ArrowRight:1}[o.key]||0)];if(c){let h=t.filter(d=>(d.offsetTop-l.offsetTop)*c>4),f=h.length&&(c>0?h[0]:h.at(-1)).offsetTop;u=h.filter(d=>d.offsetTop===f).sort((d,g)=>Math.abs(d.offsetLeft-l.offsetLeft)-Math.abs(g.offsetLeft-l.offsetLeft))[0]}!u||u===l||(o.preventDefault(),l.tabIndex=-1,u.tabIndex=0,u.focus())}),!Vs){r.classList.add("pull");let o=r.querySelector(".view"),a=()=>getComputedStyle(o).position==="sticky",l=()=>a()?innerHeight*.86/t[0].offsetHeight:2.4,c=(f,d)=>()=>{let g=s(),_=e["offset"+d],p=g["offset"+f]+g["offset"+d]/2;return(_/2-p)*l()+(a()&&d==="Height"?o.offsetHeight/2-e.offsetTop-_/2:0)},u=()=>r.classList.toggle("whole",h.progress()>.72),h=tt.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:r,onRefresh:()=>tt.delayedCall(0,u),onScrubComplete:u,start:()=>a()?"top 40%":"top 90%",end:()=>a()?"bottom bottom":"top 5%",scrub:.4,invalidateOnRefresh:!0},onUpdate:()=>u()}).fromTo(e,{scale:l,x:c("Left","Width"),y:c("Top","Height")},{scale:1,x:0,y:0,duration:.8,ease:"power2.inOut"},0).fromTo([r.querySelector("h2"),n],{autoAlpha:0},{autoAlpha:1,duration:.12},.68).to({},{duration:.12})}}if(!Vs){let r=tt.fromTo(".zero",{"--w":50},{"--w":150,ease:"none",paused:!0,immediateRender:!0,lazy:!1}),e=t=>tt.to(r,{progress:t.progress,duration:.4,overwrite:!0});et.create({trigger:".total",start:"top 92%",end:"bottom 80%",onUpdate:e,onRefresh:e})}B_();k_();z_();V_();H_({clay:gt[0].function,...Object.fromEntries(Pt.map(r=>[r.id,r.page]))});})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
