(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function Fd(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function kd(i,e,t,n,s){const r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function Bd(...i){const[e,...t]=i;let n=e;for(const s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function zd(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Hd(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Fs(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Fs.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}Hd(Fs,Error);function la(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Fs.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=la("",r.line.toString().length," "),c=t[s.line-1],f=s.line===a.line?a.column:c.length+1,d=f-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+la("",s.column-1," ")+la("",d,"^")}else e+=`
 at `+o}return e};Fs.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var f=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function o(c){return t[c.type](c)}function a(c){var f=c.map(o),d,u;if(f.sort(),f.length>0){for(d=1,u=1;d<f.length;d++)f[d-1]!==f[d]&&(f[u]=f[d],u++);f.length=u}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function Gd(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:us},r=us,o="[",a='"',l="]",c=".",f="O-O-O",d="O-O",u="0-0-0",h="0-0",p="$",v="{",m="}",g=";",_="(",y=")",x="1-0",E="0-1",b="1/2-1/2",M="*",S=/^[a-zA-Z]/,A=/^[^"]/,C=/^[0-9]/,L=/^[.]/,U=/^[a-zA-Z1-8\-=]/,I=/^[+#]/,P=/^[!?]/,G=/^[^}]/,$=/^[^\r\n]/,W=/^[ \t\r\n]/,ee=hn("tag pair"),Y=mt("[",!1),te=mt('"',!1),se=mt("]",!1),_e=hn("tag name"),Z=$t([["a","z"],["A","Z"]],!1,!1),V=hn("tag value"),de=$t(['"'],!0,!1),ve=hn("move number"),De=$t([["0","9"]],!1,!1),ge=mt(".",!1),Ue=$t(["."],!1,!1),ct=hn("standard algebraic notation"),He=mt("O-O-O",!1),et=mt("O-O",!1),ht=mt("0-0-0",!1),ue=mt("0-0",!1),be=$t([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Ee=$t(["+","#"],!1,!1),Ie=hn("suffix annotation"),Pe=$t(["!","?"],!1,!1),tt=hn("NAG"),Be=mt("$",!1),ut=hn("brace comment"),ft=mt("{",!1),Mt=$t(["}"],!0,!1),z=mt("}",!1),Ht=hn("rest of line comment"),ot=mt(";",!1),Ct=$t(["\r",`
`],!0,!1),Ce=hn("variation"),Nt=mt("(",!1),We=mt(")",!1),Ye=hn("game termination marker"),D=mt("1-0",!1),w=mt("0-1",!1),K=mt("1/2-1/2",!1),me=mt("*",!1),he=hn("whitespace"),Se=$t([" ","	","\r",`
`],!1,!1),Re=function(R,k){return zd(R,k)},re=function(R){return Object.fromEntries(R)},oe=function(R,k){return[R,k]},Te=function(R,k){return{root:R,marker:k}},F=function(R,k){return Bd(Fd(R),...k.flat())},le=function(R,k,H,ne,ae){return kd(R,k,H,ne,ae)},ie=function(R){return R},Ae=function(R){return R.replace(/[\r\n]+/g," ")},xe=function(R){return R.trim()},we=function(R){return R},ze=function(R,k){return{result:R,comment:k}},q=e.peg$currPos|0,pe=[{line:1,column:1}],Ne=q,Qe=e.peg$maxFailExpected||[],J=e.peg$silentFails|0,yt;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function mt(R,k){return{type:"literal",text:R,ignoreCase:k}}function $t(R,k,H){return{type:"class",parts:R,inverted:k,ignoreCase:H}}function Br(){return{type:"end"}}function hn(R){return{type:"other",description:R}}function zr(R){var k=pe[R],H;if(k)return k;if(R>=pe.length)H=pe.length-1;else for(H=R;!pe[--H];);for(k=pe[H],k={line:k.line,column:k.column};H<R;)i.charCodeAt(H)===10?(k.line++,k.column=1):k.column++,H++;return pe[R]=k,k}function $s(R,k,H){var ne=zr(R),ae=zr(k),Me={source:n,start:{offset:R,line:ne.line,column:ne.column},end:{offset:k,line:ae.line,column:ae.column}};return Me}function Ge(R){q<Ne||(q>Ne&&(Ne=q,Qe=[]),Qe.push(R))}function ui(R,k,H){return new Fs(Fs.buildMessage(R,k),R,k,H)}function us(){var R,k,H;return R=q,k=Hr(),H=Vr(),R=Re(k,H),R}function Hr(){var R,k,H;for(R=q,k=[],H=Ys();H!==t;)k.push(H),H=Ys();return H=X(),R=re(k),R}function Ys(){var R,k,H,ne,ae,Me,qe;return J++,R=q,X(),i.charCodeAt(q)===91?(k=o,q++):(k=t,J===0&&Ge(Y)),k!==t?(X(),H=ds(),H!==t?(X(),i.charCodeAt(q)===34?(ne=a,q++):(ne=t,J===0&&Ge(te)),ne!==t?(ae=Gr(),i.charCodeAt(q)===34?(Me=a,q++):(Me=t,J===0&&Ge(te)),Me!==t?(X(),i.charCodeAt(q)===93?(qe=l,q++):(qe=t,J===0&&Ge(se)),qe!==t?R=oe(H,ae):(q=R,R=t)):(q=R,R=t)):(q=R,R=t)):(q=R,R=t)):(q=R,R=t),J--,R===t&&J===0&&Ge(ee),R}function ds(){var R,k,H;if(J++,R=q,k=[],H=i.charAt(q),S.test(H)?q++:(H=t,J===0&&Ge(Z)),H!==t)for(;H!==t;)k.push(H),H=i.charAt(q),S.test(H)?q++:(H=t,J===0&&Ge(Z));else k=t;return k!==t?R=i.substring(R,q):R=k,J--,R===t&&(k=t,J===0&&Ge(_e)),R}function Gr(){var R,k,H;for(J++,R=q,k=[],H=i.charAt(q),A.test(H)?q++:(H=t,J===0&&Ge(de));H!==t;)k.push(H),H=i.charAt(q),A.test(H)?q++:(H=t,J===0&&Ge(de));return R=i.substring(R,q),J--,k=t,J===0&&Ge(V),R}function Vr(){var R,k,H;return R=q,k=wi(),X(),H=j(),H===t&&(H=null),X(),R=Te(k,H),R}function wi(){var R,k,H,ne;for(R=q,k=Ks(),k===t&&(k=null),H=[],ne=Wr();ne!==t;)H.push(ne),ne=Wr();return R=F(k,H),R}function Wr(){var R,k,H,ne,ae,Me,qe,st;if(R=q,X(),Xr(),X(),k=qr(),k!==t){for(H=aa(),H===t&&(H=null),ne=[],ae=$r();ae!==t;)ne.push(ae),ae=$r();for(ae=X(),Me=Ks(),Me===t&&(Me=null),qe=[],st=B();st!==t;)qe.push(st),st=B();R=le(k,H,ne,Me,qe)}else q=R,R=t;return R}function Xr(){var R,k,H,ne,ae,Me;for(J++,R=q,k=[],H=i.charAt(q),C.test(H)?q++:(H=t,J===0&&Ge(De));H!==t;)k.push(H),H=i.charAt(q),C.test(H)?q++:(H=t,J===0&&Ge(De));if(i.charCodeAt(q)===46?(H=c,q++):(H=t,J===0&&Ge(ge)),H!==t){for(ne=X(),ae=[],Me=i.charAt(q),L.test(Me)?q++:(Me=t,J===0&&Ge(Ue));Me!==t;)ae.push(Me),Me=i.charAt(q),L.test(Me)?q++:(Me=t,J===0&&Ge(Ue));k=[k,H,ne,ae],R=k}else q=R,R=t;return J--,R===t&&(k=t,J===0&&Ge(ve)),R}function qr(){var R,k,H,ne,ae,Me;if(J++,R=q,k=q,i.substr(q,5)===f?(H=f,q+=5):(H=t,J===0&&Ge(He)),H===t&&(i.substr(q,3)===d?(H=d,q+=3):(H=t,J===0&&Ge(et)),H===t&&(i.substr(q,5)===u?(H=u,q+=5):(H=t,J===0&&Ge(ht)),H===t&&(i.substr(q,3)===h?(H=h,q+=3):(H=t,J===0&&Ge(ue)),H===t))))if(H=q,ne=i.charAt(q),S.test(ne)?q++:(ne=t,J===0&&Ge(Z)),ne!==t){if(ae=[],Me=i.charAt(q),U.test(Me)?q++:(Me=t,J===0&&Ge(be)),Me!==t)for(;Me!==t;)ae.push(Me),Me=i.charAt(q),U.test(Me)?q++:(Me=t,J===0&&Ge(be));else ae=t;ae!==t?(ne=[ne,ae],H=ne):(q=H,H=t)}else q=H,H=t;return H!==t?(ne=i.charAt(q),I.test(ne)?q++:(ne=t,J===0&&Ge(Ee)),ne===t&&(ne=null),H=[H,ne],k=H):(q=k,k=t),k!==t?R=i.substring(R,q):R=k,J--,R===t&&(k=t,J===0&&Ge(ct)),R}function aa(){var R,k,H;for(J++,R=q,k=[],H=i.charAt(q),P.test(H)?q++:(H=t,J===0&&Ge(Pe));H!==t;)k.push(H),k.length>=2?H=t:(H=i.charAt(q),P.test(H)?q++:(H=t,J===0&&Ge(Pe)));return k.length<1?(q=R,R=t):R=k,J--,R===t&&(k=t,J===0&&Ge(Ie)),R}function $r(){var R,k,H,ne,ae;if(J++,R=q,X(),i.charCodeAt(q)===36?(k=p,q++):(k=t,J===0&&Ge(Be)),k!==t){if(H=q,ne=[],ae=i.charAt(q),C.test(ae)?q++:(ae=t,J===0&&Ge(De)),ae!==t)for(;ae!==t;)ne.push(ae),ae=i.charAt(q),C.test(ae)?q++:(ae=t,J===0&&Ge(De));else ne=t;ne!==t?H=i.substring(H,q):H=ne,H!==t?R=ie(H):(q=R,R=t)}else q=R,R=t;return J--,R===t&&J===0&&Ge(tt),R}function Ks(){var R;return R=Yr(),R===t&&(R=T()),R}function Yr(){var R,k,H,ne,ae;if(J++,R=q,i.charCodeAt(q)===123?(k=v,q++):(k=t,J===0&&Ge(ft)),k!==t){for(H=q,ne=[],ae=i.charAt(q),G.test(ae)?q++:(ae=t,J===0&&Ge(Mt));ae!==t;)ne.push(ae),ae=i.charAt(q),G.test(ae)?q++:(ae=t,J===0&&Ge(Mt));H=i.substring(H,q),i.charCodeAt(q)===125?(ne=m,q++):(ne=t,J===0&&Ge(z)),ne!==t?R=Ae(H):(q=R,R=t)}else q=R,R=t;return J--,R===t&&(k=t,J===0&&Ge(ut)),R}function T(){var R,k,H,ne,ae;if(J++,R=q,i.charCodeAt(q)===59?(k=g,q++):(k=t,J===0&&Ge(ot)),k!==t){for(H=q,ne=[],ae=i.charAt(q),$.test(ae)?q++:(ae=t,J===0&&Ge(Ct));ae!==t;)ne.push(ae),ae=i.charAt(q),$.test(ae)?q++:(ae=t,J===0&&Ge(Ct));H=i.substring(H,q),R=xe(H)}else q=R,R=t;return J--,R===t&&(k=t,J===0&&Ge(Ht)),R}function B(){var R,k,H,ne;return J++,R=q,X(),i.charCodeAt(q)===40?(k=_,q++):(k=t,J===0&&Ge(Nt)),k!==t?(H=wi(),H!==t?(X(),i.charCodeAt(q)===41?(ne=y,q++):(ne=t,J===0&&Ge(We)),ne!==t?R=we(H):(q=R,R=t)):(q=R,R=t)):(q=R,R=t),J--,R===t&&J===0&&Ge(Ce),R}function j(){var R,k,H;return J++,R=q,i.substr(q,3)===x?(k=x,q+=3):(k=t,J===0&&Ge(D)),k===t&&(i.substr(q,3)===E?(k=E,q+=3):(k=t,J===0&&Ge(w)),k===t&&(i.substr(q,7)===b?(k=b,q+=7):(k=t,J===0&&Ge(K)),k===t&&(i.charCodeAt(q)===42?(k=M,q++):(k=t,J===0&&Ge(me))))),k!==t?(X(),H=Ks(),H===t&&(H=null),R=ze(k,H)):(q=R,R=t),J--,R===t&&(k=t,J===0&&Ge(Ye)),R}function X(){var R,k;for(J++,R=[],k=i.charAt(q),W.test(k)?q++:(k=t,J===0&&Ge(Se));k!==t;)R.push(k),k=i.charAt(q),W.test(k)?q++:(k=t,J===0&&Ge(Se));return J--,k=t,J===0&&Ge(he),R}if(yt=r(),e.peg$library)return{peg$result:yt,peg$currPos:q,peg$FAILED:t,peg$maxFailExpected:Qe,peg$maxFailPos:Ne};if(yt!==t&&q===i.length)return yt;throw yt!==t&&q<i.length&&Ge(Br()),ui(Qe,Ne<i.length?i.charAt(Ne):null,Ne<i.length?$s(Ne,Ne+1):$s(Ne,Ne))}const Ao=0xffffffffffffffffn;function ca(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Lc(i,e){return i*e&Ao}function Vd(i){return function(){let e=BigInt(i&Ao),t=BigInt(i>>64n&Ao);const n=Lc(ca(Lc(e,5n),7n),9n);return t^=e,e=(ca(e,24n)^t^t<<16n)&Ao,t=ca(t,37n),i=t<<64n|e,n}}const Jo=Vd(0xa187eb39cdcaed8f31c4b365b102e01en),Wd=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Jo()))),Xd=Array.from({length:8},()=>Jo()),qd=Array.from({length:16},()=>Jo()),ha=Jo(),mn="w",On="b",Xt="p",Qa="n",Co="b",ir="r",Ui="q",Kt="k",ua="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Zr{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,f=nn(r),d=nn(o);this.color=n,this.piece=s,this.from=f,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const u in je)je[u]&a&&(this.flags+=Yi[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Yi.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Yi.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Yi.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Yi.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Yi.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Yi.BIG_PAWN)>-1}}const rn=-1,Yi={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},je={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ja={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},$d={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Yd={...ja,...$d},Ke={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},da={b:[16,32,17,15],w:[-16,-32,-17,-15]},Dc={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Kd=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Zd=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Jd={p:1,n:2,b:4,r:8,q:16,k:32},Qd="pnbrqkPNBRQK",Ic=[Qa,Co,ir,Ui],jd=7,ef=6,tf=1,nf=0,Jr={[Kt]:je.KSIDE_CASTLE,[Ui]:je.QSIDE_CASTLE},Ai={w:[{square:Ke.a1,flag:je.QSIDE_CASTLE},{square:Ke.h1,flag:je.KSIDE_CASTLE}],b:[{square:Ke.a8,flag:je.QSIDE_CASTLE},{square:Ke.h8,flag:je.KSIDE_CASTLE}]},sf={b:tf,w:ef},fa="--";function ns(i){return i>>4}function gr(i){return i&15}function uu(i){return"0123456789".indexOf(i)!==-1}function nn(i){const e=gr(i),t=ns(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Zs(i){return i===mn?On:mn}function rf(i){const e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(uu(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function of(i,e){const t=i.from,n=i.to,s=i.piece;let r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){const f=e[l].from,d=e[l].to,u=e[l].piece;s===u&&t!==f&&n===d&&(r++,ns(t)===ns(f)&&o++,gr(t)===gr(f)&&a++)}return r>0?o>0&&a>0?nn(t):a>0?nn(t).charAt(1):nn(t).charAt(0):""}function Ci(i,e,t,n,s,r=void 0,o=je.NORMAL){const a=ns(n);if(s===Xt&&(a===jd||a===nf))for(let l=0;l<Ic.length;l++){const c=Ic[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|je.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function Nc(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Xt:(e=e.toLowerCase(),e==="o"?Kt:e)}function pa(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class ri{_board=new Array(128);_turn=mn;_header={};_kings={w:rn,b:rn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=ua,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:rn,b:rn},this._turn=mn,this._castling={w:0,b:0},this._epSquare=rn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Yd},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){const a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){const{ok:a,error:l}=rf(e);if(!a)throw new Error(l)}const r=s[0];let o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){const l=r.charAt(a);if(l==="/")o+=8;else if(uu(l))o+=parseInt(l,10);else{const c=l<"a"?mn:On;this._put({type:l.toLowerCase(),color:c},nn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=je.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=je.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=je.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=je.QSIDE_CASTLE),this._epSquare=s[3]==="-"?rn:Ke[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=Ke.a8;o<=Ke.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);const{color:a,type:l}=this._board[o];n+=a===mn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==Ke.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[mn]&je.KSIDE_CASTLE&&(s+="K"),this._castling[mn]&je.QSIDE_CASTLE&&(s+="Q"),this._castling[On]&je.KSIDE_CASTLE&&(s+="k"),this._castling[On]&je.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==rn)if(e)r=nn(this._epSquare);else{const o=this._epSquare+(this._turn===mn?16:-16),a=[o+1,o-1];for(const l of a){if(l&136)continue;const c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Xt){this._makeMove({color:c,from:l,to:this._epSquare,piece:Xt,captured:Xt,flags:je.EP_CAPTURE});const f=!this._isKingAttacked(c);if(this._undoMove(),f){r=nn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Wd[s][r][e]}_epKey(){return this._epSquare===rn?0n:Xd[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return qd[e]}_computeHash(){let e=0n;for(let t=Ke.a8;t<=Ke.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=ha),e}_updateSetup(e){this._history.length>0||(e!==ua?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(ua)}get(e){return this._board[Ke[e]]}findPiece(e){const t=[];for(let n=Ke.a8;n<=Ke.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(nn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(Qd.indexOf(e.toLowerCase())===-1||!(n in Ke))return!1;const s=Ke[n];if(e==Kt&&!(this._kings[t]==rn||this._kings[t]==s))return!1;const r=this._board[s];return r&&r.type===Kt&&(this._kings[r.color]=rn),this._set(s,{type:e,color:t}),e===Kt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(Ke[e]),t&&t.type===Kt&&(this._kings[t.color]=rn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[Ke.e1]?.type===Kt&&this._board[Ke.e1]?.color===mn,t=this._board[Ke.e8]?.type===Kt&&this._board[Ke.e8]?.color===On;(!e||this._board[Ke.a1]?.type!==ir||this._board[Ke.a1]?.color!==mn)&&(this._castling.w&=-65),(!e||this._board[Ke.h1]?.type!==ir||this._board[Ke.h1]?.color!==mn)&&(this._castling.w&=-33),(!t||this._board[Ke.a8]?.type!==ir||this._board[Ke.a8]?.color!==On)&&(this._castling.b&=-65),(!t||this._board[Ke.h8]?.type!==ir||this._board[Ke.h8]?.color!==On)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===rn)return;const e=this._epSquare+(this._turn===mn?-16:16),t=this._epSquare+(this._turn===mn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Zs(this._turn)||this._board[t]?.type!==Xt){this._hash^=this._epKey(),this._epSquare=rn;return}const s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Xt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=rn)}_attacked(e,t,n){const s=[];for(let r=Ke.a8;r<=Ke.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const o=this._board[r],a=r-t;if(a===0)continue;const l=a+119;if(Kd[l]&Jd[o.type]){if(o.type===Xt){if(a>0&&o.color===mn||a<=0&&o.color===On)if(n)s.push(nn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(nn(r));continue}else return!0;const c=Zd[l];let f=r+c,d=!1;for(;f!==t;){if(this._board[f]!=null){d=!0;break}f+=c}if(!d)if(n){s.push(nn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,Ke[e],!0):this._attacked(this._turn,Ke[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(Zs(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Ke[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,s=0;for(let r=Ke.a8;r<=Ke.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}const o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===Co&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[Co]===1||e[Qa]===1))return!0;if(n===e[Co]+2){let r=0;const o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const s=this._moves({square:t,piece:n});return e?s.map(r=>new Zr(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=Zs(a);let c=Ke.a8,f=Ke.h1,d=!1;if(s)if(s in Ke)c=f=Ke[s],d=!0;else return[];for(let h=c;h<=f;h++){if(h&136){h+=7;continue}if(!this._board[h]||this._board[h].color===l)continue;const{type:p}=this._board[h];let v;if(p===Xt){if(r&&r!==p)continue;v=h+da[a][0],this._board[v]||(Ci(o,a,h,v,Xt),v=h+da[a][1],sf[a]===ns(h)&&!this._board[v]&&Ci(o,a,h,v,Xt,void 0,je.BIG_PAWN));for(let m=2;m<4;m++)v=h+da[a][m],!(v&136)&&(this._board[v]?.color===l?Ci(o,a,h,v,Xt,this._board[v].type,je.CAPTURE):v===this._epSquare&&Ci(o,a,h,v,Xt,Xt,je.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let m=0,g=Dc[p].length;m<g;m++){const _=Dc[p][m];for(v=h;v+=_,!(v&136);){if(!this._board[v])Ci(o,a,h,v,p);else{if(this._board[v].color===a)break;Ci(o,a,h,v,p,this._board[v].type,je.CAPTURE);break}if(p===Qa||p===Kt)break}}}}if((r===void 0||r===Kt)&&(!d||f===this._kings[a])){if(this._castling[a]&je.KSIDE_CASTLE){const h=this._kings[a],p=h+2;!this._board[h+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,h+1)&&!this._attacked(l,p)&&Ci(o,a,this._kings[a],p,Kt,void 0,je.KSIDE_CASTLE)}if(this._castling[a]&je.QSIDE_CASTLE){const h=this._kings[a],p=h-2;!this._board[h-1]&&!this._board[h-2]&&!this._board[h-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,h-1)&&!this._attacked(l,p)&&Ci(o,a,this._kings[a],p,Kt,void 0,je.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;const u=[];for(let h=0,p=o.length;h<p;h++)this._makeMove(o[h]),this._isKingAttacked(a)||u.push(o[h]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(fa,t);else if(typeof e=="object"){const r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===nn(r[o].from)&&e.to===nn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&je.NULL_MOVE)throw new Error("Null move not allowed when in check");const s=new Zr(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=Zs(t);if(this._push(e),e.flags&je.NULL_MOVE){t===On&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=rn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&je.EP_CAPTURE&&(this._turn===On?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Kt){if(this._kings[t]=e.to,e.flags&je.KSIDE_CASTLE){const s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&je.QSIDE_CASTLE){const s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Ai[t].length;s<r;s++)if(e.from===Ai[t][s].square&&this._castling[t]&Ai[t][s].flag){this._castling[t]^=Ai[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Ai[n].length;s<r;s++)if(e.to===Ai[n][s].square&&this._castling[n]&Ai[n][s].flag){this._castling[n]^=Ai[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&je.BIG_PAWN){let s;t===On?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Xt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Xt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=rn}else this._epSquare=rn;e.piece===Xt?this._halfMoves=0:e.flags&(je.CAPTURE|je.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===On&&this._moveNumber++,this._turn=n,this._hash^=ha}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new Zr(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ha;const n=this._turn,s=Zs(n);if(t.flags&je.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&je.EP_CAPTURE){let r;n===On?r=t.to-16:r=t.to+16,this._set(r,{type:Xt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(je.KSIDE_CASTLE|je.QSIDE_CASTLE)){let r,o;t.flags&je.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let s=!1;for(const u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);const r=u=>{const h=this._comments[this.fen()];if(typeof h<"u"){const p=u.length>0?" ":"";u=`${u}${p}{${h}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());const a=[];let l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);const u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){const h=`${this._moveNumber}. ...`;l=l?`${l} ${h}`:h}else u.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},f=function(u,h){for(const p of h.split(" "))if(p){if(u+p.length>t){for(;c();)u--;n.push(e),u=0}n.push(p),u+=p.length,n.push(" "),u++}return c()&&u--,u};let d=0;for(let u=0;u<a.length;u++){if(d+a[u].length>t&&a[u].includes("{")){d=f(d,a[u]);continue}d+a[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(a[u]),d+=a[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??ja[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=ja[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const s=Gd(e);this.reset();const r=s.headers;let o="";for(const c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){const c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}const l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&je.KSIDE_CASTLE)n="O-O";else if(e.flags&je.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&je.NULL_MOVE)return fa;if(e.piece!==Xt){const s=of(e,t);n+=e.piece.toUpperCase()+s}e.flags&(je.CAPTURE|je.EP_CAPTURE)&&(e.piece===Xt&&(n+=nn(e.from)[0]),n+="x"),n+=nn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=pa(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==fa)return{color:this._turn,from:0,to:0,piece:"k",flags:je.NULL_MOVE};let s=Nc(n),r=this._moves({legal:!0,piece:s});for(let u=0,h=r.length;u<h;u++)if(n===pa(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,a,l,c,f,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(d=!0))),s=Nc(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let u=0,h=r.length;u<h;u++)if(l){if((!o||o.toLowerCase()==r[u].piece)&&Ke[l]==r[u].from&&Ke[c]==r[u].to&&(!f||f.toLowerCase()==r[u].promotion))return r[u];if(d){const p=nn(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&Ke[c]==r[u].to&&(l==p[0]||l==p[1])&&(!f||f.toLowerCase()==r[u].promotion))return r[u]}}else if(n===pa(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=Ke.a8;t<=Ke.h1;t++){if(gr(t)===0&&(e+=" "+"87654321"[ns(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===mn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=Ke.a8;n<=Ke.h1;n++)this._board[n]==null?t.push(null):t.push({square:nn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Ke){const t=Ke[e];return(ns(t)+gr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const s=t.pop();if(!s)break;e?n.push(new Zr(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const s of[Kt,Ui])t[s]!==void 0&&(t[s]?this._castling[e]|=Jr[s]:this._castling[e]&=~Jr[s]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[Kt]===void 0||t[Kt]===n[Kt])&&(t[Ui]===void 0||t[Ui]===n[Ui])}getCastlingRights(e){return{[Kt]:(this._castling[e]&Jr[Kt])!==0,[Ui]:(this._castling[e]&Jr[Ui])!==0}}moveNumber(){return this._moveNumber}}const el={en:"English",uk:"Українська",ru:"Русский"},Oo="funny-chess-language";function af(){const i=new URLSearchParams(location.search).get("lang");let e=null;try{e=localStorage.getItem(Oo),i&&Object.hasOwn(el,i)&&localStorage.setItem(Oo,i)}catch{}const t=i&&Object.hasOwn(el,i)?i:e;return t==="uk"||t==="ru"?t:"en"}const ks=typeof location>"u"?"en":af(),du={Highlights:{uk:"Найкращі моменти",ru:"Лучшие моменты"},Stop:{uk:"Зупинити",ru:"Остановить"},"Share in Telegram":{uk:"Поділитися в Telegram",ru:"Поделиться в Telegram"},"Share video":{uk:"Поділитися відео",ru:"Поделиться видео"},"Copy clip link":{uk:"Копіювати посилання на момент",ru:"Копировать ссылку на момент"},"Watch highlights":{uk:"Дивитися моменти",ru:"Смотреть моменты"},"Last game highlights":{uk:"Моменти останньої партії",ru:"Моменты последней партии"},"Back to result":{uk:"До результату",ru:"К результату"},"Video format":{uk:"Формат відео",ru:"Формат видео"},Moment:{uk:"Момент",ru:"Момент"},Move:{uk:"Хід",ru:"Ход"},"Download the video to share it.":{uk:"Завантажте відео, щоб ним поділитися.",ru:"Скачайте видео, чтобы им поделиться."},"Queen • Seriously?":{uk:"Ферзь • Серйозно?",ru:"Ферзь • Серьёзно?"},"Reactions vs AI":{uk:"Реакції проти ШІ",ru:"Реакции против ИИ"},"Resume local game":{uk:"Продовжити вдвох",ru:"Продолжить вдвоём"},Settings:{uk:"Налаштування",ru:"Настройки"},Animations:{uk:"Анімації",ru:"Анимации"},Full:{uk:"Звичайні",ru:"Обычные"},"Fast ×2":{uk:"Швидкі ×2",ru:"Быстрые ×2"},"Moves only":{uk:"Лише ходи",ru:"Только ходы"},Off:{uk:"Вимкнено",ru:"Выкл."},"Final scenes":{uk:"Фінальні сцени",ru:"Финальные сцены"},"Idle reactions":{uk:"Емоції в очікуванні",ru:"Эмоции в ожидании"},Skip:{uk:"Пропустити",ru:"Пропустить"},"Cinema always plays full scenes.":{uk:"У кінотеатрі сцени завжди відтворюються повністю.",ru:"В кинотеатре сцены всегда воспроизводятся полностью."},"System motion reduction is active.":{uk:"Система обмежує рух.",ru:"Система ограничивает движение."},"Analyzing…":{uk:"Аналізую…",ru:"Анализирую…"},"Hint unavailable":{uk:"Підказка недоступна",ru:"Подсказка недоступна"},"Two on one device":{uk:"Удвох на одному пристрої",ru:"Вдвоём на одном устройстве"},"White to move":{uk:"Хід білих",ru:"Ход белых"},"Black to move":{uk:"Хід чорних",ru:"Ход чёрных"},"White wins":{uk:"Білі перемогли",ru:"Белые победили"},"Black wins":{uk:"Чорні перемогли",ru:"Чёрные победили"},King:{uk:"Король",ru:"Король"},"Pawn • Shield and club":{uk:"Пішак • Щит і дубинка",ru:"Пешка • Щит и дубинка"},"Bishop • On the whistle":{uk:"Слон • За свистком",ru:"Слон • По свистку"},"Rook • Bull rush":{uk:"Тура • На таран",ru:"Ладья • На таран"},"Knight • Full gallop":{uk:"Кінь • Повним галопом",ru:"Конь • Во весь опор"},"King • Royal slap":{uk:"Король • Королівський ляпас",ru:"Король • Королевская пощёчина"},"Queen • Divine judgement":{uk:"Ферзь • Небесна кара",ru:"Ферзь • Небесная кара"},"Expressions • Seven moods":{uk:"Емоції • Сім настроїв",ru:"Эмоции • Семь настроений"},"Missing application root":{uk:"Відсутній кореневий елемент застосунку",ru:"Нет корневого элемента приложения"},"Game panel":{uk:"Панель партії",ru:"Панель партии"},"Save screenshot as PNG":{uk:"Зберегти знімок PNG",ru:"Сохранить снимок PNG"},"Change lighting":{uk:"Змінити освітлення",ru:"Сменить освещение"},Sound:{uk:"Звук",ru:"Звук"},Oleksa:{uk:"Олекса",ru:"Олекса"},White:{uk:"Білі",ru:"Белые"},Black:{uk:"Чорні",ru:"Чёрные"},"Move list":{uk:"Запис партії",ru:"Запись партии"},"Captured pieces":{uk:"Взяті фігури",ru:"Взятые фигуры"},Draw:{uk:"Нічия",ru:"Ничья"},Resign:{uk:"Здатися",ru:"Сдаться"},Decline:{uk:"Відхилити",ru:"Отклонить"},Invite:{uk:"Запросити",ru:"Пригласить"},"Undo move":{uk:"Скасувати хід",ru:"Отменить ход"},Undo:{uk:"Назад",ru:"Назад"},"Show a possible move":{uk:"Показати можливий хід",ru:"Показать возможный ход"},Hint:{uk:"Підказка",ru:"Подсказка"},"Change view":{uk:"Змінити ракурс",ru:"Сменить ракурс"},Camera:{uk:"Камера",ru:"Камера"},"Back to menu":{uk:"До меню",ru:"В меню"},Guest:{uk:"Гість",ru:"Гость"},"Sign in with Telegram":{uk:"Увійти через Telegram",ru:"Войти через Telegram"},"Your color":{uk:"Ваш колір",ru:"Ваш цвет"},Random:{uk:"Випадково",ru:"Случайно"},"Friend timer":{uk:"Час із другом",ru:"Время с другом"},Untimed:{uk:"Без годинника",ru:"Без часов"},min:{uk:"хв",ru:"мин"},"AI level":{uk:"Рівень ШІ",ru:"Уровень ИИ"},Beginner:{uk:"Учень",ru:"Новичок"},Tactician:{uk:"Тактик",ru:"Тактик"},Master:{uk:"Майстер",ru:"Мастер"},"New game":{uk:"Нова партія",ru:"Новая партия"},"Play with a friend":{uk:"Грати з другом",ru:"Играть с другом"},Cinema:{uk:"Кінотеатр",ru:"Кинотеатр"},"Resume vs AI":{uk:"Продовжити партію з ШІ",ru:"Продолжить партию с ИИ"},"Return to room":{uk:"Повернутися в кімнату",ru:"Вернуться в комнату"},"Room link":{uk:"Посилання на кімнату",ru:"Ссылка на комнату"},"Copy link":{uk:"Скопіювати посилання",ru:"Копировать ссылку"},"Invite via Telegram":{uk:"Запросити в Telegram",ru:"Пригласить в Telegram"},"Join game":{uk:"Приєднатися до гри",ru:"Присоединиться к игре"},"Promote pawn":{uk:"Перетворення пішака",ru:"Превращение пешки"},Queen:{uk:"Ферзь",ru:"Ферзь"},Rook:{uk:"Тура",ru:"Ладья"},Bishop:{uk:"Слон",ru:"Слон"},Knight:{uk:"Кінь",ru:"Конь"},"Resign?":{uk:"Здатися?",ru:"Сдаться?"},"Your opponent will win this game.":{uk:"Партія завершиться перемогою суперника.",ru:"Соперник выиграет эту партию."},Cancel:{uk:"Скасувати",ru:"Отмена"},Rematch:{uk:"Реванш",ru:"Реванш"},"Save moves as PGN":{uk:"Зберегти ходи PGN",ru:"Сохранить ходы PGN"},"Missing element":{uk:"Відсутній елемент",ru:"Нет элемента"},"Accept draw":{uk:"Прийняти нічию",ru:"Принять ничью"},"Draw offered":{uk:"Нічию запропоновано",ru:"Ничья предложена"},"Waiting for friend…":{uk:"Чекаємо на друга…",ru:"Ждём друга…"},"Accept rematch":{uk:"Прийняти реванш",ru:"Принять реванш"},"Offer rematch":{uk:"Запропонувати реванш",ru:"Предложить реванш"},"Connection lost":{uk:"Зв’язок втрачено",ru:"Связь потеряна"},"Friend online":{uk:"Друг у грі",ru:"Друг в игре"},"Friend offline":{uk:"Друг не в мережі",ru:"Друг не в сети"},Victory:{uk:"Перемога",ru:"Победа"},Defeat:{uk:"Поразка",ru:"Поражение"},"You play White":{uk:"Ви граєте білими",ru:"Вы играете белыми"},"You play Black":{uk:"Ви граєте чорними",ru:"Вы играете чёрными"},"backup AI":{uk:"резервний ШІ",ru:"резервный ИИ"},"Evening sky":{uk:"Вечірнє небо",ru:"Вечернее небо"},"Blue hour":{uk:"Синя година",ru:"Синий час"},"Reconnecting…":{uk:"Відновлюємо зв’язок…",ru:"Восстанавливаем связь…"},"Confirming move…":{uk:"Підтверджуємо хід…",ru:"Подтверждаем ход…"},"Moving…":{uk:"Хід…",ru:"Ход…"},"Friend’s turn":{uk:"Хід друга",ru:"Ход друга"},"Oleksa is thinking…":{uk:"Олекса думає…",ru:"Олекса думает…"},"Your turn":{uk:"Ваш хід",ru:"Ваш ход"},"check!":{uk:"шах!",ru:"шах!"},"Last move:":{uk:"Останній хід:",ru:"Последний ход:"},"Starting position":{uk:"Початкова позиція",ru:"Начальная позиция"},"The chess court is in session!":{uk:"Великий шаховий суд розпочато!",ru:"Шахматный суд объявляю открытым!"},"Did someone call an air taxi for the throne?":{uk:"Трон замовляв авіатаксі?",ru:"Трон заказывал аэротакси?"},"Moves:":{uk:"Ходів:",ru:"Ходов:"},Checkmate:{uk:"Мат",ru:"Мат"},"Illegal move":{uk:"Цей хід неможливий",ru:"Недопустимый ход"},"Waiting for connection":{uk:"Очікуємо на з’єднання",ru:"Ожидаем подключения"},"Check.":{uk:"Шах.",ru:"Шах."},"The engine returned an illegal move":{uk:"Рушій повернув некоректний хід",ru:"Движок вернул недопустимый ход"},"Selected square":{uk:"Обрано поле",ru:"Выбрано поле"},"Choose a highlighted square":{uk:"Оберіть позначене поле",ru:"Выберите отмеченное поле"},"Saved game is corrupted":{uk:"Збереження пошкоджене",ru:"Сохранение повреждено"},"No moves to undo":{uk:"Немає ходу для скасування",ru:"Нечего отменять"},Try:{uk:"Спробуйте",ru:"Попробуйте"},"Sound on":{uk:"Звук увімкнено",ru:"Звук включён"},"Sound off":{uk:"Звук вимкнено",ru:"Звук выключен"},"Create room":{uk:"Створити кімнату",ru:"Создать комнату"},"Court • King behind bars":{uk:"Суд • Король за ґратами",ru:"Суд • Король за решёткой"},"Throne • Air taxi":{uk:"Трон • Авіатаксі",ru:"Трон • Аэротакси"},"Expressions • Six moods":{uk:"Емоції • Шість настроїв",ru:"Эмоции • Шесть настроений"},"Pawn • First step":{uk:"Пішак • Перший крок",ru:"Пешка • Первый шаг"},"Knight • The leap":{uk:"Кінь • Стрибок",ru:"Конь • Прыжок"},"Save frame as PNG":{uk:"Зберегти кадр PNG",ru:"Сохранить кадр PNG"},Scene:{uk:"Епізод",ru:"Эпизод"},Color:{uk:"Колір",ru:"Цвет"},"Captured piece":{uk:"Кого забирають",ru:"Кого забирают"},Pawn:{uk:"Пішак",ru:"Пешка"},Watch:{uk:"Переглянути",ru:"Смотреть"},Record:{uk:"Записати",ru:"Записать"},"Save video":{uk:"Зберегти відео",ru:"Сохранить видео"},Character:{uk:"Персонаж",ru:"Персонаж"},"This browser only supports playback.":{uk:"У цьому браузері доступний лише перегляд.",ru:"В этом браузере доступен только просмотр."},"Recording…":{uk:"Триває запис…",ru:"Идёт запись…"},"Playing…":{uk:"Триває показ…",ru:"Идёт показ…"},"Preparing video ·":{uk:"Готуємо відео ·",ru:"Готовим видео ·"},"Finishing video…":{uk:"Завершуємо запис…",ru:"Завершаем запись…"},frames:{uk:"кадрів",ru:"кадров"},"Frame export unavailable":{uk:"Покадровий експорт недоступний",ru:"Покадровый экспорт недоступен"},"Recording in real time…":{uk:"Запис у реальному часі…",ru:"Запись в реальном времени…"},Replay:{uk:"Повторити",ru:"Повторить"},"Playback finished.":{uk:"Показ завершено.",ru:"Показ завершён."},"Recording failed. Try Chromium.":{uk:"Не вдалося записати відео. Спробуйте Chromium.",ru:"Не удалось записать видео. Попробуйте Chromium."},"Could not play this scene.":{uk:"Не вдалося показати сцену.",ru:"Не удалось показать сцену."},Download:{uk:"Завантажити",ru:"Скачать"},MB:{uk:"МБ",ru:"МБ"},"Recording ready.":{uk:"Запис готовий.",ru:"Запись готова."},"The browser returned no video.":{uk:"Браузер не повернув відео.",ru:"Браузер не вернул видео."},"This game is open in another tab.":{uk:"Партію відкрито в іншій вкладці.",ru:"Партия открыта в другой вкладке."},"Both seats are taken.":{uk:"Обидва місця вже зайняті.",ru:"Оба места уже заняты."},"This room is missing or has expired.":{uk:"Кімната не існує або термін її дії минув.",ru:"Комната не существует или срок её действия истёк."},"Room unavailable":{uk:"Кімната недоступна",ru:"Комната недоступна"},"Invite a friend":{uk:"Запросіть друга",ru:"Пригласите друга"},"Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.":{uk:"Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.",ru:"Отправьте ссылку. Партия начнётся, когда друг присоединится. Комната действует 24 часа после последнего хода."},"Connecting…":{uk:"Підключення…",ru:"Подключение…"},"Waiting for the server.":{uk:"Очікуємо на відповідь сервера.",ru:"Ожидаем ответа сервера."},"Creating room…":{uk:"Створюємо кімнату…",ru:"Создаём комнату…"},"Preparing your invite link.":{uk:"Готуємо посилання для друга.",ru:"Готовим ссылку для друга."},"Too many rooms. Try again in a minute.":{uk:"Забагато кімнат. Спробуйте за хвилину.",ru:"Слишком много комнат. Попробуйте через минуту."},"Could not create a room. Check your connection and allow browser storage.":{uk:"Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.",ru:"Не удалось создать комнату. Проверьте соединение и разрешите хранение данных в браузере."},"Link copied":{uk:"Посилання скопійовано",ru:"Ссылка скопирована"},"Copied! Send the link to your friend and keep this tab open.":{uk:"Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.",ru:"Готово! Отправьте ссылку другу и оставьте вкладку открытой."},"Copy the selected link.":{uk:"Скопіюйте виділене посилання.",ru:"Скопируйте выделенную ссылку."},"Check the room link.":{uk:"Перевірте посилання на кімнату.",ru:"Проверьте ссылку на комнату."},"You’re invited":{uk:"Вас запрошено",ru:"Вас пригласили"},"Your seat will be saved in this browser. No sign-up required.":{uk:"Місце закріпиться за цим браузером. Реєстрація не потрібна.",ru:"Место закрепится за этим браузером. Регистрация не нужна."},"Allow browser storage.":{uk:"Дозвольте зберігання даних у браузері.",ru:"Разрешите хранение данных в браузере."},"Move rejected. Updating position…":{uk:"Хід відхилено. Оновлюємо позицію…",ru:"Ход отклонён. Обновляем позицию…"},"Could not restore the position. Reload the page.":{uk:"Не вдалося відновити позицію. Оновіть сторінку.",ru:"Не удалось восстановить позицию. Обновите страницу."},"Restoring connection…":{uk:"Відновлюємо з’єднання…",ru:"Восстанавливаем соединение…"},"Server unavailable. Try reloading the page.":{uk:"Сервер не відповідає. Спробуйте оновити сторінку.",ru:"Сервер не отвечает. Попробуйте обновить страницу."},"First sign-in creates a profile with your name and photo.":{uk:"Перший вхід створить профіль із ніком і фото.",ru:"При первом входе создаётся профиль с ником и фото."},"Sign out":{uk:"Вийти",ru:"Выйти"},"Reopen the game via @FunnyChessGameBot.":{uk:"Відкрий гру заново через @FunnyChessGameBot.",ru:"Откройте игру заново через @FunnyChessGameBot."},"Sign-in canceled.":{uk:"Вхід скасовано.",ru:"Вход отменён."},"Sign-in failed. Reopen the game and try again.":{uk:"Не вдалося підтвердити вхід. Відкрий гру заново й повтори спробу.",ru:"Не удалось войти. Откройте игру заново и повторите попытку."},"Could not sign out. Try again.":{uk:"Не вдалося вийти. Спробуй ще раз.",ru:"Не удалось выйти. Попробуйте ещё раз."},"PNG screenshot":{uk:"Знімок PNG",ru:"Снимок PNG"},"Funny Chess screenshot":{uk:"Знімок Funny Chess",ru:"Снимок Funny Chess"},Close:{uk:"Закрити",ru:"Закрыть"},"Download PNG":{uk:"Завантажити PNG",ru:"Скачать PNG"},Share:{uk:"Поділитися",ru:"Поделиться"},"Could not save the PNG. Try again.":{uk:"Не вдалося створити знімок PNG. Спробуйте ще раз.",ru:"Не удалось создать снимок PNG. Попробуйте ещё раз."},"♟ Play Funny Chess with me! I’m waiting at the board.":{uk:"♟ Зіграємо у Funny Chess? Твій суперник уже за дошкою!",ru:"♟ Сыграем в Funny Chess? Я уже за доской!"},"UFO • First contact":{uk:"НЛО • Контакт на дошці",ru:"НЛО • Контакт на доске"},"Piano • The final chord":{uk:"Рояль • Останній акорд",ru:"Рояль • Последний аккорд"},"Balloon • No ticket":{uk:"Повітряна куля • Без квитка",ru:"Воздушный шар • Без билета"},"Whale • Making waves":{uk:"Кит • Море по коліна",ru:"Кит • Море по колено"},"Magician • A rabbit for a queen":{uk:"Фокусник • Кролик замість ферзя",ru:"Фокусник • Кролик вместо ферзя"},"Pterodactyl • Lunch from above":{uk:"Птеродактиль • Обід з неба",ru:"Птеродактиль • Обед с неба"},"Police • Under arrest":{uk:"Поліція • Шаховий арешт",ru:"Полиция • Шахматный арест"},"Trapdoor • Going down":{uk:"Пастка • Мінус поверх",ru:"Ловушка • Этажом ниже"},"Pistol • Black to move":{uk:"Пістолет • Хід чорних",ru:"Пистолет • Ход чёрных"},"3D chessboard. Select a piece, then a destination square.":{uk:"Тривимірна шахова дошка. Клацніть фігуру, потім поле призначення.",ru:"Трёхмерная шахматная доска. Выберите фигуру, затем поле назначения."},Stalemate:{uk:"Пат",ru:"Пат"},"Insufficient material":{uk:"Недостатньо матеріалу",ru:"Недостаточно материала"},"Threefold repetition":{uk:"Триразове повторення позиції",ru:"Троекратное повторение позиции"},"Fifty-move rule":{uk:"Правило 50 ходів",ru:"Правило 50 ходов"},"Time expired":{uk:"Час вичерпано",ru:"Время истекло"},Resignation:{uk:"Здача",ru:"Сдача"},"Draw by agreement":{uk:"За згодою гравців",ru:"По соглашению игроков"},"Draw by chess rules":{uk:"Нічия за правилами шахів",ru:"Ничья по правилам шахмат"},"Game over":{uk:"Партію завершено",ru:"Партия завершена"},"Your turn — check!":{uk:"Ваш хід — шах!",ru:"Ваш ход — шах!"},"No moves yet":{uk:"Ще немає ходів",ru:"Ходов пока нет"},Language:{uk:"Мова",ru:"Язык"},"Telegram is unavailable. You can play as a guest.":{uk:"Telegram недоступний. Можна грати як гість.",ru:"Telegram недоступен. Можно играть как гость."},Player:{uk:"Гравець",ru:"Игрок"},"Confirm sign-in in Telegram and return here.":{uk:"Підтвердь вхід у Telegram і повернися сюди.",ru:"Подтверди вход в Telegram и вернись сюда."},"Verifying your profile…":{uk:"Перевіряємо профіль…",ru:"Проверяем профиль…"},"Welcome to the Funny Chess team!":{uk:"Вітаємо в команді Funny Chess!",ru:"Добро пожаловать в команду Funny Chess!"},"Allow cookies to stay signed in.":{uk:"Дозволь файли cookie, щоб залишатися в профілі.",ru:"Разреши файлы cookie, чтобы оставаться в профиле."},"Sign-in timed out. Allow pop-ups and try again.":{uk:"Час входу вичерпано. Дозволь спливні вікна й спробуй ще раз.",ru:"Время входа истекло. Разреши всплывающие окна и попробуй снова."}};function N(i){return ks==="en"?i:du[i][ks]}const lf=["Draw","Victory","Defeat","Checkmate","Stalemate","Insufficient material","Threefold repetition","Fifty-move rule","Time expired","Resignation","Draw by agreement","Draw by chess rules","Game over"];function Qo(i){const e=lf.find(t=>du[t].uk===i);return e?N(e):i}function cf(){document.documentElement.lang=ks,document.documentElement.style.setProperty("--empty-moves",JSON.stringify(N("No moves yet"))),document.documentElement.style.setProperty("--history-label",JSON.stringify(N("Move list")));const i=document.querySelector("#language");for(const[n,s]of Object.entries(el))i.add(new Option(s,n));i.value=ks;const e=document.querySelectorAll("#color,#minutes,#difficulty"),t=Oo+"-settings";try{const n=JSON.parse(sessionStorage.getItem(t)??"null");sessionStorage.removeItem(t);for(const s of e)Array.from(s.options).some(r=>r.value===n?.[s.id])&&(s.value=n[s.id])}catch{}i.onchange=()=>{const n=new URL(location.href);document.getElementById("friend-back").hidden||n.searchParams.set("mode","friend");try{sessionStorage.setItem(t,JSON.stringify(Object.fromEntries(Array.from(e,s=>[s.id,s.value])))),localStorage.setItem(Oo,i.value),n.searchParams.delete("lang")}catch{n.searchParams.set("lang",i.value)}location.replace(n.href)}}const fu=["ufo","piano","balloon","whale","magic"],Is={p:"shield",b:"whistle",r:"charge",n:"gallop",k:"slap",q:"judgement"};function Fo(i){return Object.values(Is).some(e=>e===i)}const jo={shield:N("Pawn • Shield and club"),whistle:N("Bishop • On the whistle"),charge:N("Rook • Bull rush"),gallop:N("Knight • Full gallop"),slap:N("King • Royal slap"),judgement:N("Queen • Divine judgement"),ufo:N("UFO • First contact"),piano:N("Piano • The final chord"),balloon:N("Balloon • No ticket"),whale:N("Whale • Making waves"),magic:N("Magician • A rabbit for a queen"),pterodactyl:N("Pterodactyl • Lunch from above"),police:N("Police • Under arrest"),trapdoor:N("Trapdoor • Going down"),pistol:N("Pistol • Black to move")};function hf(i,e=[],t=Math.random()){const n=Is[i],s=e.at(-1)===n?0:.76;if(t<s)return n;const r=e.slice(-3),o=r.includes("pterodactyl")?1:.97;if(t>=o&&o<1)return"pterodactyl";const l=[...fu,"police","trapdoor"].filter(c=>!r.includes(c));return l[Math.min(l.length-1,Math.floor((t-s)/(o-s)*l.length))]}function uf(i,e,t){const n=[];for(let r=e-1;r>0&&n.length<3;r--){const o=i[r]?.exit;o&&n.unshift(o)}const s=hf(t.piece,n);return i[e]={exit:s},s}function Zl(i,e){const t={},n=e?.exit;i.captured&&typeof n=="string"&&Object.hasOwn(jo,n)&&(n!=="pistol"||i.color==="b")&&(!Fo(n)||n===Is[i.piece])&&(t.exit=n);const s=e?.queen;if(typeof s=="string"&&/^[a-h][1-8]$/.test(s)){const r=new ri(i.after).get(s);r?.type==="q"&&r.color===i.color&&(t.queen=s)}return t}function Jl(i,e){const t=[];for(const[s,r]of i.entries()){const o=s+1,{exit:a,queen:l}=Zl(r,e[o]);if(a){const c=a==="pterodactyl"?90:Fo(a)?0:48,f=r.captured==="q"?52:r.captured==="r"?20:r.captured==="p"?0:10,d=r.isEnPassant()?28:r.promotion?32:r.san.includes("+")?8:0;t.push({move:r,ply:o,kind:a,exit:a,score:c+f+d})}l&&t.push({move:r,ply:o,kind:"disbelief",queen:l,exit:a,score:75}),r.san.endsWith("#")?t.push({move:r,ply:o,kind:r.color==="w"?"court":"throne",exit:a,score:40}):!a&&!l&&(r.promotion||r.san.includes("+")||r.isKingsideCastle()||r.isQueensideCastle())&&t.push({move:r,ply:o,kind:"move",score:r.promotion?35:-1})}const n=i.at(-1);return!t.length&&n&&t.push({move:n,ply:i.length,kind:"move",score:0}),t.sort((s,r)=>r.score-s.score||r.ply-s.ply)}function tl(i){return Math.ceil(i.ply/2)+(i.move.color==="w"?". ":"… ")+i.move.san}const pu="funny-chess-last-highlights-v1";function df(i,e,t,n){const s=Jl(i,e);if(s.length)try{localStorage.setItem(pu,JSON.stringify({moves:i.map(r=>r.lan),notes:e,color:t,theme:n}))}catch{}return{clips:s,color:t,theme:n}}function ff(){try{const i=JSON.parse(localStorage.getItem(pu)??"null");if(!Array.isArray(i?.moves)||!i.moves.length||!i.notes||!["w","b"].includes(i.color)||!["blue","sunset"].includes(i.theme))return;const e=new ri,t=i.moves.map(n=>e.move(n));return{clips:Jl(t,i.notes),color:i.color,theme:i.theme}}catch{return}}function Uc(i,e){const t=[e.move.before,e.move.lan,e.kind,e.exit??"",e.queen??"",i.color,i.theme];return btoa(t.join("|")).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function pf(i){if(/^[A-Za-z0-9_-]{1,256}$/.test(i))try{const e=atob(i.replaceAll("-","+").replaceAll("_","/")).split("|"),[t,n,s,r,o,a,l]=e;if(e.length!==7||!t||!n||!s||!/^([a-h][1-8]){2}[qrbn]?$/.test(n)||a!=="w"&&a!=="b"||l!=="sunset"&&l!=="blue"||!/^[1-8prnbqkPRNBQK/]+ [wb] [-KQkq]+ (-|[a-h][36]) \d{1,4} [1-9]\d{0,4}$/.test(t))return;const c=new ri(t);if(c.fen()!==t||c.board().flat().filter(Boolean).length>32)return;const f=c.moveNumber()*2-(c.turn()==="w"?1:0),d=c.move(n);if(d.lan!==n||d.captured==="k")return;const u=Zl(d,{exit:r,queen:o});if(r&&u.exit!==r||o&&u.queen!==o)return;const h=Jl([d],{1:u}).find(p=>p.kind===s);if(h&&h.exit===(r||void 0)&&h.queen===(o||void 0))return{clips:[{...h,ply:f}],color:a,theme:l}}catch{}}function mf(i,e){if(!(i.turn()===e.color||i.isGameOver()))for(const t of i.moves({verbose:!0})){if(t.captured!=="q")continue;const n=t.to;if(e.to!==n){const r=new ri(e.before);if(r.isAttacked(n,i.turn())&&!r.isAttacked(n,e.color))continue}if(!new ri(t.after).moves({verbose:!0}).some(r=>r.to===n))return n}}function gf(i,e,t=32){if(i<12)return 0;const n=Math.max(t,8),s=e*37%n,r=(i-12+(n-s)%n*1.6)%(n*1.6);return r<1.6?Math.sin(r*Math.PI/1.6)**2:0}const _r=new URLSearchParams(location.search),ko=_r.get("tgWebAppStartParam"),Ei=_r.get("tg")==="1"||_r.has("tgWebAppStartParam")||new URLSearchParams(location.hash.slice(1)).has("tgWebAppVersion"),_f=ko?.startsWith("clip_")?ko.slice(5):null,vr=_r.get("room")||(ko?.startsWith("room_")?ko.slice(5):null),ma=Ei&&!vr?_r.get("mode"):null;function vf(){if(!Ei)return;document.documentElement.classList.add("telegram");const i=()=>{const e=window.Telegram?.WebApp;e&&(e.ready(),e.expand(),e.isVersionAtLeast?.("7.7")&&e.disableVerticalSwipes?.())};window.Telegram?.WebApp?i():document.getElementById("telegram-sdk")?.addEventListener("load",i,{once:!0})}function mu(i){return"https://t.me/FunnyChessGameBot?startapp=room_"+encodeURIComponent(i)}function xf(i){gu(mu(i),N("♟ Play Funny Chess with me! I’m waiting at the board."))}function Mf(i,e){gu("https://t.me/FunnyChessGameBot?startapp=clip_"+encodeURIComponent(i),"♟ Funny Chess · "+e)}function gu(i,e){const n="https://t.me/share/url?"+new URLSearchParams({url:i,text:e}),s=window.Telegram?.WebApp;s?.openTelegramLink&&s.isVersionAtLeast?.("6.1")?s.openTelegramLink(n):window.open(n,"_blank","noopener,noreferrer")}function yf(){const i=document.getElementById("account"),e=document.querySelector("#login"),t=document.getElementById("nick"),n=document.getElementById("portrait"),s=document.getElementById("account-note"),r=Ei,o=crypto.randomUUID(),a=()=>window.Telegram?.WebApp?.initData;async function l(v,m){const g=await fetch("/api/account",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:v,mini:r,proof:m,language:ks,challenge:o}),signal:AbortSignal.timeout(15e3)});if(!g.ok)throw Error("Account unavailable");return g.json()}function c(v){if(i.hidden=!1,e.disabled=!1,t.textContent=v?.name??N("Guest"),s.textContent=v?"":N("First sign-in creates a profile with your name and photo."),e.textContent=N(v?"Sign out":"Sign in with Telegram"),n.hidden=!v,n.replaceChildren(),v){const m=Array.from(v.name.replace(/^@/,""))[0]?.toUpperCase()??"♟";if(n.textContent=m,v.avatar){const g=new Image;g.alt="",g.referrerPolicy="no-referrer",g.onerror=()=>{g.parentNode===n&&(n.textContent=m)},g.src=v.avatar,n.replaceChildren(g)}}}async function f(v){if(!v){e.disabled=!1,s.textContent=N(r?"Reopen the game via @FunnyChessGameBot.":"Sign-in canceled.");return}e.disabled=!0,s.textContent=N("Verifying your profile…");try{const{profile:m,created:g}=await l("login",v);if(!m)throw Error();d(m),g&&(s.textContent=N("Welcome to the Funny Chess team!"));const _=await l("status",r?v:void 0).catch(()=>null);_&&!_.profile&&t.textContent===m.name&&(s.textContent=N("Allow cookies to stay signed in."))}catch{r||await u().catch(()=>{}),e.disabled=!1,s.textContent=N("Sign-in failed. Reopen the game and try again.")}}function d(v){c(v),e.onclick=async()=>{e.disabled=!0;try{await l("logout"),i.hidden=!0,await u()}catch{s.textContent=N("Could not sign out. Try again."),e.disabled=!1}}}async function u(){let v=await l("status");if(v.guestOnly)return;if(r&&v.resume&&a()&&(v=await l("status",a())),v.profile)return d(v.profile);if(r){c(),e.onclick=()=>{f(a())};return}const{client_id:m,nonce:g}=v;if(!m||!g)return;const _=()=>{c(),e.onclick=()=>{e.disabled=!0,s.textContent=N("Confirm sign-in in Telegram and return here.");let x=!0;const E=setTimeout(()=>{x=!1,e.disabled=!1,s.textContent=N("Sign-in timed out. Allow pop-ups and try again.")},12e4);window.Telegram?.Login?.auth({client_id:m,nonce:g,scope:v.welcome?["profile","write"]:["profile"],lang:ks},b=>{x&&(x=!1,clearTimeout(E),f(b?.id_token))})}};if(window.Telegram?.Login)return _();const y=document.createElement("script");y.src="https://oauth.telegram.org/js/telegram-login.js?6",y.onload=_,y.onerror=()=>{c(),s.textContent=N("Telegram is unavailable. You can play as a guest."),e.disabled=!0},document.head.append(y)}const h=()=>{u().catch(()=>{i.hidden=!0})},p=document.getElementById("telegram-sdk");r&&p&&!window.Telegram?.WebApp?p.addEventListener("load",h,{once:!0}):h()}async function Sf(i){const{width:e,height:t}=i,n=i.getContext("2d"),s=Math.round(Math.min(e*.039,t*.034)),r="650 "+s+'px "Inter Variable", sans-serif',o=new Image;o.src="./favicon.svg";const a="Funny Chess";await Promise.all([o.decode(),document.fonts.load(r,a).catch(()=>[])]);const l=n.createLinearGradient(0,t-s*3.6,0,t);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.58)"),n.fillStyle=l,n.fillRect(0,t-s*3.6,e,s*3.6),n.font=r;const c=Math.round(s*1.35),f=Math.round((e-c-s*.3-n.measureText(a).width)/2),d=Math.round(t-s*1.3);return n.globalAlpha=.91,n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=s*.22,n.drawImage(o,f,d-c/2,c,c),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(a,f+c+s*.3,d+s*.06),new Promise((u,h)=>i.toBlob(p=>p?u(p):h(new Error("PNG export failed")),"image/png"))}function bf(i){const e=new File([i],"funny-chess-"+Date.now()+".png",{type:"image/png"}),t=URL.createObjectURL(e),n=document.createElement("a");if(n.href=t,n.download=e.name,!Ei){document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),6e4);return}const s=document.createElement("dialog");s.className="modal-card snapshot-preview",s.setAttribute("aria-label",N("PNG screenshot"));const r=new Image;r.src=t,r.alt=N("Funny Chess screenshot");const o=document.createElement("button");if(o.textContent=N("Close"),o.onclick=()=>s.close(),n.textContent=N("Download PNG"),s.append(r,n),navigator.canShare?.({files:[e]})){const a=document.createElement("button");a.textContent=N("Share"),a.onclick=async()=>{try{await navigator.share({files:[e]})}catch(l){l instanceof DOMException&&l.name==="AbortError"||(a.hidden=!0)}},s.append(a)}s.append(o),s.onclose=()=>{s.remove(),URL.revokeObjectURL(t)},document.body.append(s),s.showModal()}function Ef(i,e){for(const t of document.querySelectorAll("[data-snapshot]"))t.onclick=async()=>{if(!i.frameWriter)try{bf(await Sf(i.snapshot()))}catch{e(N("Could not save the PNG. Try again."))}}}const xi=i=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,wf={back:"M20 12H4m7-7-7 7 7 7",undo:"M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2",camera:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",orbit:"M2 12a10 5 0 1 0 20 0 10 5 0 1 0-20 0M12 3v18m-3-3 3 3 3-3",hint:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",sound:"M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",mute:"M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",bot:"M12 3v4M5 7h14v12H5z M2 11v4m20-4v4M9 12v2m6-2v2",user:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",link:"M10 14l4-4M7 11l-2 2a4.25 4.25 0 0 0 6 6l2-2m4-4 2-2a4.25 4.25 0 0 0-6-6l-2 2",copy:"M9 9h11v12H9zM5 15H3V3h11v2",send:"M3 11 21 3l-5 18-5-6-3 3v-5l8-6-6 7",play:"M6 4v16l13-8z",repeat:"M3 11a9 9 0 1 1 2 7M3 4v7h7",record:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",film:"M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4",download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",flag:"M5 21V4m0 1c6-6 8 4 15-1v10c-7 5-9-5-15 1"},vt=i=>xi(`<path d="${wf[i]}"/>`),nl=i=>vt(i?"sound":"mute"),Oc='<img width="26" height="26" src="./favicon.svg" alt="">',Fc="funny-chess-playback-v1",kc={full:N("Full"),fast:N("Fast ×2"),moves:N("Moves only"),off:N("Off")},Tf=xi('<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>'),Bc=`<button class="tool preferences" title="${N("Settings")}" aria-label="${N("Settings")}" aria-haspopup="dialog">${Tf}</button>`;function Af(i,e){try{const u=JSON.parse(localStorage.getItem(Fc)??"{}");typeof u.motion=="string"&&Object.hasOwn(kc,u.motion)&&(i.motion=u.motion),i.finales=u.finales!==!1,i.reactions=u.reactions!==!1,i.drama=u.drama!==!1,e.enabled=u.sound!==!1}catch{}const t=document.createElement("dialog");t.className="modal-card preferences-panel",t.setAttribute("aria-labelledby","settings-title"),t.innerHTML=`
    <h2 id="settings-title">${N("Settings")}</h2>
    <label>${N("Animations")}<select id="motion">${Object.entries(kc).map(([u,h])=>`<option value="${u}">${h}</option>`).join("")}</select></label>
    <label>${N("Final scenes")}<input type="checkbox" id="finales"></label>
    <label>${N("Idle reactions")}<input type="checkbox" id="reactions"></label>
    <label>${N("Reactions vs AI")}<input type="checkbox" id="drama"></label>
    <label>${N("Sound")}<input type="checkbox" id="effects-sound"></label>
    <p>${N("Cinema always plays full scenes.")}</p>
    <form method="dialog"><button class="primary">${N("Close")}</button></form>`,document.body.append(t);const n=t.querySelector("select"),s=t.querySelector("#finales"),r=t.querySelector("#reactions"),o=t.querySelector("#drama"),a=t.querySelector("#effects-sound"),l=matchMedia("(prefers-reduced-motion: reduce)");function c(){n.value=l.matches?"off":i.motion,n.disabled=l.matches,s.disabled=!i.fullScenes,s.checked=!s.disabled&&i.finales,r.disabled=i.motionOff,r.checked=!r.disabled&&i.reactions,o.disabled=i.motionOff,o.checked=!o.disabled&&i.drama,a.checked=e.enabled,t.querySelector("p").textContent=(l.matches?N("System motion reduction is active.")+" ":"")+N("Cinema always plays full scenes.")}function f(){i.invalidate();const{motion:u,finales:h,reactions:p}=i;try{localStorage.setItem(Fc,JSON.stringify({motion:u,finales:h,reactions:p,drama:i.drama,sound:e.enabled}))}catch{}c()}l.addEventListener("change",c),n.onchange=()=>{i.motion=n.value,f()},s.onchange=()=>{i.finales=s.checked,f()},r.onchange=()=>{i.reactions=r.checked,f()},o.onchange=()=>{i.drama=o.checked,f()},a.onchange=()=>document.getElementById("sound").click(),document.querySelectorAll(".preferences").forEach(u=>u.onclick=()=>{c(),t.showModal()});const d=document.getElementById("skip-scene");return d.onclick=()=>i.skip(),window.addEventListener("keydown",u=>{u.code==="Space"&&!d.hidden&&!t.open&&!u.repeat&&(u.preventDefault(),i.skip())}),{save:f,dialog:t,skip:d}}const Cf="modulepreload",Rf=function(i,e){return new URL(i,e).href},zc={},Pf=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(f=>{if(f=Rf(f,n),f in zc)return;zc[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const v=o[p];if(v.href===f&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":Cf,d||(h.as="script"),h.crossOrigin="",h.href=f,l&&h.setAttribute("nonce",l),document.head.appendChild(h),d)return new Promise((p,v)=>{h.addEventListener("load",p),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Hc={"16:9":[1280,720],"9:16":[720,1280],"1:1":[960,960]};async function Lf(i,e){const{width:t,height:n}=i,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d",{alpha:!1}),o=document.createElement("canvas");o.width=t,o.height=Math.round(Math.min(t,n)*.16);const a=o.getContext("2d"),l="650 "+Math.round(o.height*.22)+'px "Inter Variable", sans-serif',c=new Image;c.src="./favicon.svg",await Promise.all([c.decode(),document.fonts.load(l,"Funny Chess").catch(()=>[])]);const f=a.createLinearGradient(0,0,0,o.height);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,.79)"),a.fillStyle=f,a.fillRect(0,0,t,o.height);const d=o.height*.63,u=o.height*.34,h=t*.045;return a.drawImage(c,h,d-u/2,u,u),a.font=l,a.textBaseline="middle",a.fillStyle="#fff",a.fillText("Funny Chess",h+u*1.28,d),a.textAlign="right",a.fillStyle="#ffcb85",a.fillText(tl(e),t-h,d),a.font="500 "+Math.round(o.height*.14)+'px "Inter Variable", sans-serif',a.textAlign="center",a.fillStyle="#eee",a.fillText("funny-chess.pp.ua",t/2,d),{output:s,composite(p){r.drawImage(p,0,0,t,n),r.drawImage(o,0,n-o.height)}}}const Ql="187",Bi={ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Df=0,Gc=1,If=2,cr=1,Nf=2,sr=3,ss=0,Ln=1,Rn=2,Ns=0,hr=1,il=2,Vc=3,Wc=4,Uf=5,Cs=100,Of=101,Ff=102,kf=103,Bf=104,zf=200,Hf=201,Gf=202,Vf=203,_u=204,vu=205,Wf=206,Xf=207,qf=208,$f=209,Yf=210,Kf=211,Zf=212,Jf=213,Qf=214,sl=0,rl=1,ol=2,xr=3,al=4,ll=5,cl=6,hl=7,xu=0,jf=1,e0=2,yi=0,Mu=1,yu=2,Su=3,jl=4,bu=5,Eu=6,wu=7,Tu=300,Bs=301,Mr=302,ga=303,_a=304,Bo=1e3,Mi=1001,ul=1002,ln=1003,t0=1004,Qr=1005,Pn=1006,va=1007,Fi=1008,Fn=1009,Au=1010,Cu=1011,yr=1012,ec=1013,ai=1014,ii=1015,li=1016,tc=1017,nc=1018,zs=1020,Ru=35902,Pu=35899,Lu=1021,Du=1022,si=1023,Hi=1026,ki=1027,Iu=1028,ic=1029,rs=1030,sc=1031,rc=1033,Ro=33776,Po=33777,Lo=33778,Do=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,_l=37492,vl=37496,xl=37488,Ml=37489,zo=37490,yl=37491,Sl=37808,bl=37809,El=37810,wl=37811,Tl=37812,Al=37813,Cl=37814,Rl=37815,Pl=37816,Ll=37817,Dl=37818,Il=37819,Nl=37820,Ul=37821,Ol=36492,Fl=36494,kl=36495,Bl=36283,zl=36284,Ho=36285,Hl=36286,n0=3200,Gl=0,i0=1,Oi="",yn="srgb",Go="srgb-linear",Vo="linear",Rt="srgb",xa=7680,s0=519,r0=512,o0=513,a0=514,Nu=515,l0=516,c0=517,Uu=518,Ou=519,h0=35044,u0=35048,Xc="300 es",Kn=2e3,Sr=2001;function d0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){const i=Wo("canvas");return i.style.display="block",i}const qc={};function $c(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Fu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function wt(...i){i=Fu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Io(...i){const e=i.join(" ");e in qc||(qc[e]=!0,Ze(...i))}function p0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const m0={[sl]:sl,[ol]:cl,[al]:al,[xr]:ll,[rl]:rl,[cl]:ol,[hl]:hl,[ll]:xr};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const ur=Math.PI/180,br=180/Math.PI;function hs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function oc(i,e){return(i%e+e)%e}function g0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _0(i,e,t){return i!==e?(t-i)/(e-i):0}function dr(i,e,t){return(1-t)*i+t*e}function v0(i,e,t,n){return dr(i,e,1-Math.exp(-t*n))}function x0(i,e=1){return e-Math.abs(oc(i,e*2)-e)}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function b0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function w0(i){i!==void 0&&(Yc=i);let e=Yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(i){return i*ur}function A0(i){return i*br}function C0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function R0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P0(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*f,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*h,a*c);break;case"YXY":i.set(l*h,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*h,a*f,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(i,e){if(e.constructor===Float32Array)return i;const t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zu(i,e){if(e.constructor===Float32Array)return i;const t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const $e={DEG2RAD:ur,RAD2DEG:br,generateUUID:hs,clamp:Je,euclideanModulo:oc,mapLinear:g0,inverseLerp:_0,lerp:dr,damp:v0,pingpong:x0,smoothstep:M0,smootherstep:y0,randInt:S0,randFloat:b0,randFloatSpread:E0,seededRandom:w0,degToRad:T0,radToDeg:A0,isPowerOfTwo:C0,ceilPowerOfTwo:R0,floorPowerOfTwo:ku,setQuaternionFromProperEuler:P0,normalize:zu,denormalize:Bu},Tc=class Tc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;let fe=Tc;class Gn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],u=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==h||f!==p){let m=l*u+c*h+f*p+d*v;m<0&&(u=-u,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y,l=l*g+u*a,c=c*g+h*a,f=f*g+p*a,d=d*g+v*a}else{l=l*g+u*a,c=c*g+h*a,f=f*g+p*a,d=d*g+v*a;const _=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=_,c*=_,f*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[o],u=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+f*d+l*h-c*u,e[t+1]=l*p+f*u+c*d-a*h,e[t+2]=c*p+f*h+a*u-l*d,e[t+3]=f*p-a*d-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),d=a(r/2),u=l(n/2),h=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*d+c*h*p,this._y=c*h*d-u*f*p,this._z=c*f*p+u*h*d,this._w=c*f*d-u*h*p;break;case"YXZ":this._x=u*f*d+c*h*p,this._y=c*h*d-u*f*p,this._z=c*f*p-u*h*d,this._w=c*f*d+u*h*p;break;case"ZXY":this._x=u*f*d-c*h*p,this._y=c*h*d+u*f*p,this._z=c*f*p+u*h*d,this._w=c*f*d-u*h*p;break;case"ZYX":this._x=u*f*d-c*h*p,this._y=c*h*d+u*f*p,this._z=c*f*p-u*h*d,this._w=c*f*d+u*h*p;break;case"YZX":this._x=u*f*d+c*h*p,this._y=c*h*d+u*f*p,this._z=c*f*p-u*h*d,this._w=c*f*d-u*h*p;break;case"XZY":this._x=u*f*d-c*h*p,this._y=c*h*d-u*f*p,this._z=c*f*p+u*h*d,this._w=c*f*d+u*h*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(f-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ac=class Ac{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=s+l*d+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;let O=Ac;const Ma=new O,Kc=new Gn,Cc=class Cc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],u=n[2],h=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],x=s[7],E=s[2],b=s[5],M=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*m+a*y+l*b,r[6]=o*g+a*x+l*M,r[1]=c*v+f*_+d*E,r[4]=c*m+f*y+d*b,r[7]=c*g+f*x+d*M,r[2]=u*v+h*_+p*E,r[5]=u*m+h*y+p*b,r[8]=u*g+h*x+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*l-f*r,h=c*r-o*l,p=t*d+n*u+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(s*c-f*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(f*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ya.makeScale(e,t)),this}rotate(e){return Io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return Io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;let nt=Cc;const ya=new nt,Zc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){const i={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Go]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const St=L0();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fs;class D0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Wo("canvas")),fs.width=e.width,fs.height=e.height;const s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let I0=0;class lc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?D0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let N0=0;const ba=new O;class _n extends Xi{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=Mi,s=Mi,r=Pn,o=Fi,a=si,l=Fn,c=_n.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=hs(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bo:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bo:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Tu;_n.DEFAULT_ANISOTROPY=1;const Rc=class Rc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],h=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(h+1)/2,E=(g+1)/2,b=(f+u)/4,M=(d+v)/4,S=(p+m)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=M/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=M/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;let kt=Rc;class U0 extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new lc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends U0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hu extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class O0 extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zo=class Zo{constructor(e,t,n,s,r,o,a,l,c,f,d,u,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,d,u,h,p,v,m)}set(e,t,n,s,r,o,a,l,c,f,d,u,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=u,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*f,h=o*d,p=a*f,v=a*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,h=l*d,p=c*f,v=c*d;t[0]=u+v*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=h*a-p,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,h=l*d,p=c*f,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*f,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,h=o*d,p=a*f,v=a*d;t[0]=l*f,t[4]=p*c-h,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*f,t[4]=v-u*d,t[8]=p*d+h,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=h*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+v,t[5]=o*f,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*f,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,k0)}lookAt(e,t,n){const s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ri.crossVectors(n,Nn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ri.crossVectors(n,Nn)),Ri.normalize(),jr.crossVectors(Nn,Ri),s[0]=Ri.x,s[4]=jr.x,s[8]=Nn.x,s[1]=Ri.y,s[5]=jr.y,s[9]=Nn.y,s[2]=Ri.z,s[6]=jr.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],u=n[9],h=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],E=n[15],b=s[0],M=s[4],S=s[8],A=s[12],C=s[1],L=s[5],U=s[9],I=s[13],P=s[2],G=s[6],$=s[10],W=s[14],ee=s[3],Y=s[7],te=s[11],se=s[15];return r[0]=o*b+a*C+l*P+c*ee,r[4]=o*M+a*L+l*G+c*Y,r[8]=o*S+a*U+l*$+c*te,r[12]=o*A+a*I+l*W+c*se,r[1]=f*b+d*C+u*P+h*ee,r[5]=f*M+d*L+u*G+h*Y,r[9]=f*S+d*U+u*$+h*te,r[13]=f*A+d*I+u*W+h*se,r[2]=p*b+v*C+m*P+g*ee,r[6]=p*M+v*L+m*G+g*Y,r[10]=p*S+v*U+m*$+g*te,r[14]=p*A+v*I+m*W+g*se,r[3]=_*b+y*C+x*P+E*ee,r[7]=_*M+y*L+x*G+E*Y,r[11]=_*S+y*U+x*$+E*te,r[15]=_*A+y*I+x*W+E*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*h-c*u,y=a*h-c*d,x=a*u-l*d,E=o*h-c*f,b=o*u-l*f,M=o*d-a*f;return t*(v*_-m*y+g*x)-n*(p*_-m*E+g*b)+s*(p*y-v*E+g*M)-r*(p*x-v*b+m*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,y=t*l-s*o,x=t*c-r*o,E=n*l-s*a,b=n*c-r*a,M=s*c-r*l,S=f*v-d*p,A=f*m-u*p,C=f*g-h*p,L=d*m-u*v,U=d*g-h*v,I=u*g-h*m,P=_*I-y*U+x*L+E*C-b*A+M*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/P;return e[0]=(a*I-l*U+c*L)*G,e[1]=(s*U-n*I-r*L)*G,e[2]=(v*M-m*b+g*E)*G,e[3]=(u*b-d*M-h*E)*G,e[4]=(l*C-o*I-c*A)*G,e[5]=(t*I-s*C+r*A)*G,e[6]=(m*x-p*M-g*y)*G,e[7]=(f*M-u*x+h*y)*G,e[8]=(o*U-a*C+c*S)*G,e[9]=(n*C-t*U-r*S)*G,e[10]=(p*b-v*x+g*_)*G,e[11]=(d*x-f*b-h*_)*G,e[12]=(a*A-o*L-l*S)*G,e[13]=(t*L-n*A+s*S)*G,e[14]=(v*y-p*E-m*_)*G,e[15]=(f*E-d*y+u*_)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,d=a+a,u=r*c,h=r*f,p=r*d,v=o*f,m=o*d,g=a*d,_=l*c,y=l*f,x=l*d,E=n.x,b=n.y,M=n.z;return s[0]=(1-(v+g))*E,s[1]=(h+x)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(h-x)*b,s[5]=(1-(u+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+y)*M,s[9]=(m-_)*M,s[10]=(1-(u+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ps.set(s[0],s[1],s[2]).length();const a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);const c=1/o,f=1/a,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=f,Wn.elements[5]*=f,Wn.elements[6]*=f,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Kn,l=!1){const c=this.elements,f=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Sr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn,l=!1){const c=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Kn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Sr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Zo.prototype.isMatrix4=!0;let It=Zo;const ps=new O,Wn=new It,F0=new O(0,0,0),k0=new O(1,1,1),Ri=new O,jr=new O,Nn=new O,Qc=new It,jc=new Gn;class Gi{constructor(e=0,t=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class cc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let B0=0;const eh=new O,ms=new Gn,fi=new It,eo=new O,Js=new O,z0=new O,H0=new Gn,th=new O(1,0,0),nh=new O(0,1,0),ih=new O(0,0,1),sh={type:"added"},G0={type:"removed"},gs={type:"childadded",child:null},Ea={type:"childremoved",child:null};class cn extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new O,t=new Gi,n=new Gn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new nt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Js,eo,this.up):fi.lookAt(eo,Js,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(fi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),gs.child=e,this.dispatchEvent(gs),gs.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,H0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new O(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pt extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V0={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&u>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},to={h:0,s:0,l:0};function Ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=oc(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ta(o,r,e+1/3),this.g=Ta(o,r,e),this.b=Ta(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=Gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return St.workingToColorSpace(pn.copy(this),e),Math.round(Je(pn.r*255,0,255))*65536+Math.round(Je(pn.g*255,0,255))*256+Math.round(Je(pn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=yn){St.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(to);const n=dr(Pi.h,to.h,t),s=dr(Pi.s,to.s,t),r=dr(Pi.l,to.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new xt;xt.NAMES=Gu;class fr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(e),this.near=t,this.far=n}clone(){return new fr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class W0 extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Xn=new O,pi=new O,Aa=new O,mi=new O,_s=new O,vs=new O,rh=new O,Ca=new O,Ra=new O,Pa=new O,La=new kt,Da=new kt,Ia=new kt;class Yn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),pi.subVectors(n,t),Aa.subVectors(e,t);const o=Xn.dot(Xn),a=Xn.dot(pi),l=Xn.dot(Aa),c=pi.dot(pi),f=pi.dot(Aa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,h=(c*l-a*f)*u,p=(o*f-a*l)*u;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return La.setScalar(0),Da.setScalar(0),Ia.setScalar(0),La.fromBufferAttribute(e,t),Da.fromBufferAttribute(e,n),Ia.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Da,r.y),o.addScaledVector(Ia,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),pi.subVectors(e,t),Xn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Xn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;_s.subVectors(s,n),vs.subVectors(r,n),Ca.subVectors(e,n);const l=_s.dot(Ca),c=vs.dot(Ca);if(l<=0&&c<=0)return t.copy(n);Ra.subVectors(e,s);const f=_s.dot(Ra),d=vs.dot(Ra);if(f>=0&&d<=f)return t.copy(s);const u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(_s,o);Pa.subVectors(e,r);const h=_s.dot(Pa),p=vs.dot(Pa);if(p>=0&&h<=p)return t.copy(r);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(vs,a);const m=f*p-h*d;if(m<=0&&d-f>=0&&h-p>=0)return rh.subVectors(r,s),a=(d-f)/(d-f+(h-p)),t.copy(s).addScaledVector(rh,a);const g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(_s,o).addScaledVector(vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class os{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),io.subVectors(this.max,Qs),xs.subVectors(e.a,Qs),Ms.subVectors(e.b,Qs),ys.subVectors(e.c,Qs),Li.subVectors(Ms,xs),Di.subVectors(ys,Ms),Ki.subVectors(xs,ys);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Ki.z,Ki.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Ki.z,0,-Ki.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Ki.y,Ki.x,0];return!Na(t,xs,Ms,ys,io)||(t=[1,0,0,0,1,0,0,0,1],!Na(t,xs,Ms,ys,io))?!1:(so.crossVectors(Li,Di),t=[so.x,so.y,so.z],Na(t,xs,Ms,ys,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new O,new O,new O,new O,new O,new O,new O,new O],qn=new O,no=new os,xs=new O,Ms=new O,ys=new O,Li=new O,Di=new O,Ki=new O,Qs=new O,io=new O,so=new O,Zi=new O;function Na(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),f=n.dot(Zi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Wt=new O,ro=new fe;let X0=0;class zi extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=h0,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):zu(e,this.array)}}class Vu extends zi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wu extends zi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends zi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const q0=new os,js=new O,Ua=new O;class hc{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);const t=js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Ua)),this.expandByPoint(js.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $0=0;const kn=new It,Oa=new cn,Ss=new O,Un=new os,er=new os,tn=new O;class qt extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d0(e)?Wu:Vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Un.min,er.min),Un.expandByPoint(tn),tn.addVectors(Un.max,er.max),Un.expandByPoint(tn)):(Un.expandByPoint(er.min),Un.expandByPoint(er.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)tn.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(e,c),tn.add(Ss)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;const f=new O,d=new O,u=new O,h=new fe,p=new fe,v=new fe,m=new O,g=new O;function _(A,C,L){c[A]=c[C]=c[L]=1,f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),d.sub(f),u.sub(f),p.sub(h),v.sub(h);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(U),a[A].add(m),a[C].add(m),a[L].add(m),l[A].add(g),l[C].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,C=y.length;A<C;++A){const L=y[A],U=L.start,I=L.count;for(let P=U,G=U+I;P<G;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new O,E=new O,b=new O,M=new O;function S(A){b.fromBufferAttribute(s,A),M.copy(b);const C=a[A];x.copy(C),x.sub(b.multiplyScalar(b.dot(C))).normalize(),E.crossVectors(M,C);const U=E.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,U)}for(let A=0,C=n.count;A<C;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,f=new O,d=new O;if(e)for(let u=0,h=e.count;u<h;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f);let h=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*f;for(let g=0;g<f;g++)u[p++]=c[h++]}return new zi(u,f,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){const u=c[f],h=e(u,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){const h=c[d];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],d=r[c];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fa=new O,Y0=new O,K0=new nt;class ti{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Fa.subVectors(n,t).cross(Y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Fa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||K0.getNormalMatrix(e),s=this.coplanarPoint(Fa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Z0=0;class Lr extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=hr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const _i=new O,ka=new O,oo=new O,ao=new O;class uc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ka.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(ka);const r=e.distanceTo(t)*.5,o=-this.direction.dot(oo),a=ao.dot(this.direction),l=-ao.dot(oo),c=ao.lengthSq(),f=Math.abs(1-o*o);let d,u,h,p;if(f>0)if(d=o*l-a,u=o*a-l,p=r*f,d>=0)if(u>=-p)if(u<=p){const v=1/f;d*=v,u*=v,h=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ka).addScaledVector(oo,u),h}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,x=Math.abs(l),E=Math.abs(c),b=Math.abs(f);let M,S,A,C,L,U,I,P,G,$,W,ee;if(x>=E&&x>=b?(A=l,U=d,G=p,ee=g,l>=0?(M=c,S=f,C=u,L=h,I=v,P=m,$=_,W=y):(M=f,S=c,C=h,L=u,I=m,P=v,$=y,W=_)):E>=b?(A=c,U=u,G=v,ee=_,c>=0?(M=f,S=l,C=h,L=d,I=m,P=p,$=y,W=g):(M=l,S=f,C=d,L=h,I=p,P=m,$=g,W=y)):(A=f,U=h,G=m,ee=y,f>=0?(M=l,S=c,C=d,L=u,I=p,P=v,$=g,W=_):(M=c,S=l,C=u,L=d,I=v,P=p,$=_,W=g)),A===0)return null;const Y=M/A,te=S/A,se=1/A,_e=C-Y*U,Z=L-te*U,V=I-Y*G,de=P-te*G,ve=$-Y*ee,De=W-te*ee,ge=ve*de-De*V,Ue=_e*De-Z*ve,ct=V*Z-de*_e;if(s){if(ge<0||Ue<0||ct<0)return null}else if((ge<0||Ue<0||ct<0)&&(ge>0||Ue>0||ct>0))return null;const He=ge+Ue+ct;if(He===0)return null;const et=se*(ge*U+Ue*G+ct*ee);return(He>0?et<0:et>0)?null:this.at(et/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const oh=new It,Ji=new uc,lo=new hc,ah=new O,co=new O,ho=new O,uo=new O,Ba=new O,fo=new O,lh=new O,po=new O;class it extends cn{constructor(e=new qt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],d=r[l];f!==0&&(Ba.fromBufferAttribute(d,e),o?fo.addScaledVector(Ba,f):fo.addScaledVector(Ba.sub(t),f))}t.add(fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(lo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(lo,ah)===null||Ji.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(oh.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,E=y;x<E;x+=3){const b=a.getX(x),M=a.getX(x+1),S=a.getX(x+2);s=mo(this,g,e,n,c,f,d,b,M,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=mo(this,o,e,n,c,f,d,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,E=y;x<E;x+=3){const b=x,M=x+1,S=x+2;s=mo(this,g,e,n,c,f,d,b,M,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const _=m,y=m+1,x=m+2;s=mo(this,o,e,n,c,f,d,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function J0(i,e,t,n,s,r,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ss,a),l===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,co),i.getVertexPosition(l,ho),i.getVertexPosition(c,uo);const f=J0(i,e,t,n,co,ho,uo,lh);if(f){const d=new O;Yn.getBarycoord(lh,co,ho,uo,d),s&&(f.uv=Yn.getInterpolatedAttribute(s,a,l,c,d,new fe)),r&&(f.uv1=Yn.getInterpolatedAttribute(r,a,l,c,d,new fe)),o&&(f.normal=Yn.getInterpolatedAttribute(o,a,l,c,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new O,materialIndex:0};Yn.getNormal(co,ho,uo,u.normal),f.face=u,f.barycoord=d}return f}class Q0 extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,f=ln,d,u){super(null,o,a,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qi=new hc,j0=new fe(.5,.5),go=new O;class Er{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],h=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-o,h-f,g-p,E-_).normalize(),s[1].setComponents(c+o,h+f,g+p,E+_).normalize(),s[2].setComponents(c+a,h+d,g+v,E+y).normalize(),s[3].setComponents(c-a,h-d,g-v,E-y).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,h-u,g-m,E-x).normalize();else if(s[4].setComponents(c-l,h-u,g-m,E-x).normalize(),t===Kn)s[5].setComponents(c+l,h+u,g+m,E+x).normalize();else if(t===Sr)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);const t=j0.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ch=new It;class dc{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Er),n[s].setFromProjectionMatrix(ch,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Er),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new dc().copy(this)}}class Xu extends _n{constructor(e=[],t=Bs,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qu extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hs extends _n{constructor(e,t,n=ai,s,r,o,a=ln,l=ln,c,f=Hi,d=1){if(f!==Hi&&f!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $u extends Hs{constructor(e,t=ai,n=Bs,s,r,o=ln,a=ln,l,c=Hi){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yu extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zt extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],d=[];let u=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function p(v,m,g,_,y,x,E,b,M,S,A){const C=x/M,L=E/S,U=x/2,I=E/2,P=b/2,G=M+1,$=S+1;let W=0,ee=0;const Y=new O;for(let te=0;te<$;te++){const se=te*L-I;for(let _e=0;_e<G;_e++){const Z=_e*C-U;Y[v]=Z*_,Y[m]=se*y,Y[g]=P,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=b>0?1:-1,f.push(Y.x,Y.y,Y.z),d.push(_e/M),d.push(1-te/S),W+=1}}for(let te=0;te<S;te++)for(let se=0;se<M;se++){const _e=u+se+G*te,Z=u+se+G*(te+1),V=u+(se+1)+G*(te+1),de=u+(se+1)+G*te;l.push(_e,Z,de),l.push(Z,V,de),ee+=6}a.addGroup(h,ee,A),h+=ee,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fc extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],f=t/2,d=Math.PI/2*e,u=t,h=2*d+u,p=n*2+r,v=s+1,m=new O,g=new O;for(let _=0;_<=p;_++){let y=0,x=0,E=0,b=0;if(_<=n){const A=_/n,C=A*Math.PI/2;x=-f-e*Math.cos(C),E=e*Math.sin(C),b=-e*Math.cos(C),y=A*d}else if(_<=n+r){const A=(_-n)/r;x=-f+A*t,E=e,b=0,y=d+A*u}else{const A=(_-n-r)/n,C=A*Math.PI/2;x=f+e*Math.sin(C),E=e*Math.cos(C),b=e*Math.sin(C),y=d+u+A*d}const M=Math.max(0,Math.min(1,y/h));let S=0;_===0?S=.5/s:_===p&&(S=-.5/s);for(let A=0;A<=s;A++){const C=A/s,L=C*Math.PI*2,U=Math.sin(L),I=Math.cos(L);g.x=-E*I,g.y=x,g.z=E*U,a.push(g.x,g.y,g.z),m.set(-E*I,b,E*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+S,M)}if(_>0){const A=(_-1)*v;for(let C=0;C<s;C++){const L=A+C,U=A+C+1,I=_*v+C,P=_*v+C+1;o.push(L,U,I),o.push(U,P,I)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Xo extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new O,f=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const h=n+d/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],d=[],u=[],h=[];let p=0;const v=[],m=n/2;let g=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function _(){const x=new O,E=new O;let b=0;const M=(t-e)/n;for(let S=0;S<=r;S++){const A=[],C=S/r,L=C*(t-e)+e;for(let U=0;U<=s;U++){const I=U/s,P=I*l+a,G=Math.sin(P),$=Math.cos(P);E.x=L*G,E.y=-C*n+m,E.z=L*$,d.push(E.x,E.y,E.z),x.set(G,M,$).normalize(),u.push(x.x,x.y,x.z),h.push(I,1-C),A.push(p++)}v.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){const C=v[A][S],L=v[A+1][S],U=v[A+1][S+1],I=v[A][S+1];(e>0||A!==0)&&(f.push(C,L,I),b+=3),(t>0||A!==r-1)&&(f.push(L,U,I),b+=3)}c.addGroup(g,b,0),g+=b}function y(x){const E=p,b=new fe,M=new O;let S=0;const A=x===!0?e:t,C=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*C,0),u.push(0,C,0),h.push(.5,.5),p++;const L=p;for(let U=0;U<=s;U++){const P=U/s*l+a,G=Math.cos(P),$=Math.sin(P);M.x=A*$,M.y=m*C,M.z=A*G,d.push(M.x,M.y,M.z),u.push(0,C,0),b.x=G*.5+.5,b.y=$*.5*C+.5,h.push(b.x,b.y),p++}for(let U=0;U<s;U++){const I=E+U,P=L+U;x===!0?f.push(P,P+1,I):f.push(P+1,P,I),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ps extends Zn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ps(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dr extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new O,x=new O,E=new O;for(let b=0;b<t.length;b+=3)h(t[b+0],y),h(t[b+1],x),h(t[b+2],E),l(y,x,E,_)}function l(_,y,x,E){const b=E+1,M=[];for(let S=0;S<=b;S++){M[S]=[];const A=_.clone().lerp(x,S/b),C=y.clone().lerp(x,S/b),L=b-S;for(let U=0;U<=L;U++)U===0&&S===b?M[S][U]=A:M[S][U]=A.clone().lerp(C,U/L)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){const C=Math.floor(A/2);A%2===0?(u(M[S][C+1]),u(M[S+1][C]),u(M[S][C])):(u(M[S][C+1]),u(M[S+1][C+1]),u(M[S+1][C]))}}function c(_){const y=new O;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function f(){const _=new O;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(x,1-E)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){const y=o[_+0],x=o[_+2],E=o[_+4],b=Math.max(y,x,E),M=Math.min(y,x,E);b>.9&&M<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function h(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){const _=new O,y=new O,x=new O,E=new O,b=new fe,M=new fe,S=new fe;for(let A=0,C=0;A<r.length;A+=9,C+=6){_.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),b.set(o[C+0],o[C+1]),M.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),E.copy(_).add(y).add(x).divideScalar(3);const L=m(E);v(b,C+0,_,L),v(M,C+2,y,L),v(S,C+4,x,L)}}function v(_,y,x,E){E<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.vertices,e.indices,e.radius,e.detail)}}class an extends Dr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new an(e.radius,e.detail)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,h=(o-f)/u;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,s=[],r=[],o=[],a=new O,l=new It;for(let h=0;h<=e;h++){const p=h/e;s[h]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Je(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Je(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class pc extends hi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*f-h*d+this.aX,c=u*d+h*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ep extends pc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,h=(a-o)/f-(l-o)/(f+d)+(l-a)/d;u*=f,h*=f,s(o,a,u,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const hh=new O,uh=new O,za=new mc,Ha=new mc,Ga=new mc;class Ku extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(uh.subVectors(s[0],s[1]).add(s[0]),c=uh);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=hh),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),za.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,p,v,m),Ha.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,p,v,m),Ga.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,p,v,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),Ha.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),Ga.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return n.set(za.calc(l),Ha.calc(l),Ga.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function tp(i,e){const t=1-i;return t*t*e}function np(i,e){return 2*(1-i)*i*e}function ip(i,e){return i*i*e}function pr(i,e,t,n){return tp(i,e)+np(i,t)+ip(i,n)}function sp(i,e){const t=1-i;return t*t*t*e}function rp(i,e){const t=1-i;return 3*t*t*i*e}function op(i,e){return 3*(1-i)*i*i*e}function ap(i,e){return i*i*i*e}function mr(i,e,t,n,s){return sp(i,e)+rp(i,t)+op(i,n)+ap(i,s)}class Zu extends hi{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lp extends hi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y),mr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ju extends hi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cp extends hi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qu extends hi{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ju extends hi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y),pr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(dh(a,l.x,c.x,f.x,d.x),dh(a,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new fe().fromArray(s))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:ep,CatmullRomCurve3:Ku,CubicBezierCurve:Zu,CubicBezierCurve3:lp,EllipseCurve:pc,LineCurve:Ju,LineCurve3:cp,QuadraticBezierCurve:Qu,QuadraticBezierCurve3:ju,SplineCurve:ed});class hp extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new qo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class fh extends hp{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ju(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Qu(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Zu(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ed(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new pc(e,t,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class td extends fh{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new fh().fromJSON(s))}return this}}function up(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=nd(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=gp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,d=l;for(let u=t;u<s;u+=t){const h=i[u],p=i[u+1];h<a&&(a=h),p<l&&(l=p),h>f&&(f=h),p>d&&(d=p)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return wr(r,o,t,a,l,c,0),o}function nd(i,e,t,n,s){let r;if(s===Ap(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ph(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ph(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Ar(r),r=r.next),r}function as(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ar(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&yp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?fp(i,n,s,r):dp(i)){e.push(l.i,i.i,c.i),Ar(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=pp(as(i),e),wr(i,e,t,n,s,r,2)):o===2&&mp(i,e,t,n,s,r):wr(as(i),e,t,n,s,r,1);break}}}function dp(i){const e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),h=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=d&&p.y<=h&&rr(s,a,r,l,o,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fp(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Bt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,f=s.y,d=r.y,u=o.y,h=Math.min(a,l,c),p=Math.min(f,d,u),v=Math.max(a,l,c),m=Math.max(f,d,u),g=Vl(h,p,e,t,n),_=Vl(v,m,e,t,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&rr(a,f,l,d,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=h&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&rr(a,f,l,d,c,u,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=h&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&rr(a,f,l,d,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=h&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&rr(a,f,l,d,c,u,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function pp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Gs(n,s)&&sd(n,t,t.next,s)&&Tr(n,s)&&Tr(s,n)&&(e.push(n.i,t.i,s.i),Ar(t),Ar(t.next),t=i=s),t=t.next}while(t!==i);return as(t)}function mp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ep(o,a)){let l=rd(o,a);o=as(o,o.next),l=as(l,l.next),wr(o,e,t,n,s,r,0),wr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gp(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=nd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(_p);for(let r=0;r<s.length;r++)t=vp(s[r],t);return t}function _p(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vp(i,e){const t=xp(i,e);if(!t)return e;const n=rd(t,i);return as(n,n.next),as(t,t.next)}function xp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&id(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);Tr(t,i)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&Mp(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function Mp(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function yp(i,e,t,n){let s=i;do s.z===0&&(s.z=Vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sp(s)}function Sp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function id(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function rr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&id(i,e,t,n,s,r,o,a)}function Ep(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wp(i,e)&&(Tr(i,e)&&Tr(e,i)&&Tp(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Gs(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function sd(i,e,t,n){const s=vo(Bt(i,e,t)),r=vo(Bt(i,e,n)),o=vo(Bt(t,n,i)),a=vo(Bt(t,n,e));return!!(s!==r&&o!==a||s===0&&_o(i,t,e)||r===0&&_o(i,n,e)||o===0&&_o(t,i,n)||a===0&&_o(t,e,n))}function _o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vo(i){return i>0?1:i<0?-1:0}function wp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Tr(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Tp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rd(i,e){const t=Wl(i.i,i.x,i.y),n=Wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ph(i,e,t,n){const s=Wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Cp{static triangulate(e,t,n=2){return up(e,t,n)}}class Ls{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ls.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];mh(e),gh(n,e);let o=e.length;t.forEach(mh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gh(n,t[l]);const a=Cp.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function mh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class gc extends qt{constructor(e=new td([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Rp;let y,x=!1,E,b,M,S;if(g){y=g.getSpacedPoints(f),x=!0,u=!1;const ue=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,ue),b=new O,M=new O,S=new O}u||(m=0,h=0,p=0,v=0);const A=a.extractPoints(c);let C=A.shape;const L=A.holes;if(!Ls.isClockWise(C)){C=C.reverse();for(let ue=0,be=L.length;ue<be;ue++){const Ee=L[ue];Ls.isClockWise(Ee)&&(L[ue]=Ee.reverse())}}function I(ue){const Ee=10000000000000001e-36;let Ie=ue[0];for(let Pe=1;Pe<=ue.length;Pe++){const tt=Pe%ue.length,Be=ue[tt],ut=Be.x-Ie.x,ft=Be.y-Ie.y,Mt=ut*ut+ft*ft,z=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),Ht=Ee*z*z;if(Mt<=Ht){ue.splice(tt,1),Pe--;continue}Ie=Be}}I(C),L.forEach(I);const P=L.length,G=C;for(let ue=0;ue<P;ue++){const be=L[ue];C=C.concat(be)}function $(ue,be,Ee){return be||wt("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(be,Ee)}const W=C.length;function ee(ue,be,Ee){let Ie,Pe,tt;const Be=ue.x-be.x,ut=ue.y-be.y,ft=Ee.x-ue.x,Mt=Ee.y-ue.y,z=Be*Be+ut*ut,Ht=Be*Mt-ut*ft;if(Math.abs(Ht)>Number.EPSILON){const ot=Math.sqrt(z),Ct=Math.sqrt(ft*ft+Mt*Mt),Ce=be.x-ut/ot,Nt=be.y+Be/ot,We=Ee.x-Mt/Ct,Ye=Ee.y+ft/Ct,D=((We-Ce)*Mt-(Ye-Nt)*ft)/(Be*Mt-ut*ft);Ie=Ce+Be*D-ue.x,Pe=Nt+ut*D-ue.y;const w=Ie*Ie+Pe*Pe;if(w<=2)return new fe(Ie,Pe);tt=Math.sqrt(w/2)}else{let ot=!1;Be>Number.EPSILON?ft>Number.EPSILON&&(ot=!0):Be<-Number.EPSILON?ft<-Number.EPSILON&&(ot=!0):Math.sign(ut)===Math.sign(Mt)&&(ot=!0),ot?(Ie=-ut,Pe=Be,tt=Math.sqrt(z)):(Ie=Be,Pe=ut,tt=Math.sqrt(z/2))}return new fe(Ie/tt,Pe/tt)}const Y=[];for(let ue=0,be=G.length,Ee=be-1,Ie=ue+1;ue<be;ue++,Ee++,Ie++)Ee===be&&(Ee=0),Ie===be&&(Ie=0),Y[ue]=ee(G[ue],G[Ee],G[Ie]);const te=[];let se,_e=Y.concat();for(let ue=0,be=P;ue<be;ue++){const Ee=L[ue];se=[];for(let Ie=0,Pe=Ee.length,tt=Pe-1,Be=Ie+1;Ie<Pe;Ie++,tt++,Be++)tt===Pe&&(tt=0),Be===Pe&&(Be=0),se[Ie]=ee(Ee[Ie],Ee[tt],Ee[Be]);te.push(se),_e=_e.concat(se)}let Z;if(m===0)Z=Ls.triangulateShape(G,L);else{const ue=[],be=[];for(let Ee=0;Ee<m;Ee++){const Ie=Ee/m,Pe=h*Math.cos(Ie*Math.PI/2),tt=p*Math.sin(Ie*Math.PI/2)+v;for(let Be=0,ut=G.length;Be<ut;Be++){const ft=$(G[Be],Y[Be],tt);Ue(ft.x,ft.y,-Pe),Ie===0&&ue.push(ft)}for(let Be=0,ut=P;Be<ut;Be++){const ft=L[Be];se=te[Be];const Mt=[];for(let z=0,Ht=ft.length;z<Ht;z++){const ot=$(ft[z],se[z],tt);Ue(ot.x,ot.y,-Pe),Ie===0&&Mt.push(ot)}Ie===0&&be.push(Mt)}}Z=Ls.triangulateShape(ue,be)}const V=Z.length,de=p+v;for(let ue=0;ue<W;ue++){const be=u?$(C[ue],_e[ue],de):C[ue];x?(M.copy(E.normals[0]).multiplyScalar(be.x),b.copy(E.binormals[0]).multiplyScalar(be.y),S.copy(y[0]).add(M).add(b),Ue(S.x,S.y,S.z)):Ue(be.x,be.y,0)}for(let ue=1;ue<=f;ue++)for(let be=0;be<W;be++){const Ee=u?$(C[be],_e[be],de):C[be];x?(M.copy(E.normals[ue]).multiplyScalar(Ee.x),b.copy(E.binormals[ue]).multiplyScalar(Ee.y),S.copy(y[ue]).add(M).add(b),Ue(S.x,S.y,S.z)):Ue(Ee.x,Ee.y,d/f*ue)}for(let ue=m-1;ue>=0;ue--){const be=ue/m,Ee=h*Math.cos(be*Math.PI/2),Ie=p*Math.sin(be*Math.PI/2)+v;for(let Pe=0,tt=G.length;Pe<tt;Pe++){const Be=$(G[Pe],Y[Pe],Ie);Ue(Be.x,Be.y,d+Ee)}for(let Pe=0,tt=L.length;Pe<tt;Pe++){const Be=L[Pe];se=te[Pe];for(let ut=0,ft=Be.length;ut<ft;ut++){const Mt=$(Be[ut],se[ut],Ie);x?Ue(Mt.x,Mt.y+y[f-1].y,y[f-1].x+Ee):Ue(Mt.x,Mt.y,d+Ee)}}}ve(),De();function ve(){const ue=s.length/3;if(u){let be=0,Ee=W*be;for(let Ie=0;Ie<V;Ie++){const Pe=Z[Ie];ct(Pe[2]+Ee,Pe[1]+Ee,Pe[0]+Ee)}be=f+m*2,Ee=W*be;for(let Ie=0;Ie<V;Ie++){const Pe=Z[Ie];ct(Pe[0]+Ee,Pe[1]+Ee,Pe[2]+Ee)}}else{for(let be=0;be<V;be++){const Ee=Z[be];ct(Ee[2],Ee[1],Ee[0])}for(let be=0;be<V;be++){const Ee=Z[be];ct(Ee[0]+W*f,Ee[1]+W*f,Ee[2]+W*f)}}n.addGroup(ue,s.length/3-ue,0)}function De(){const ue=s.length/3;let be=0;ge(G,be),be+=G.length;for(let Ee=0,Ie=L.length;Ee<Ie;Ee++){const Pe=L[Ee];ge(Pe,be),be+=Pe.length}n.addGroup(ue,s.length/3-ue,1)}function ge(ue,be){let Ee=ue.length;for(;--Ee>=0;){const Ie=Ee;let Pe=Ee-1;Pe<0&&(Pe=ue.length-1);for(let tt=0,Be=f+m*2;tt<Be;tt++){const ut=W*tt,ft=W*(tt+1),Mt=be+Ie+ut,z=be+Pe+ut,Ht=be+Pe+ft,ot=be+Ie+ft;He(Mt,z,Ht,ot)}}}function Ue(ue,be,Ee){l.push(ue),l.push(be),l.push(Ee)}function ct(ue,be,Ee){et(ue),et(be),et(Ee);const Ie=s.length/3,Pe=_.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);ht(Pe[0]),ht(Pe[1]),ht(Pe[2])}function He(ue,be,Ee,Ie){et(ue),et(be),et(Ie),et(be),et(Ee),et(Ie);const Pe=s.length/3,tt=_.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);ht(tt[0]),ht(tt[1]),ht(tt[3]),ht(tt[1]),ht(tt[2]),ht(tt[3])}function et(ue){s.push(l[ue*3+0]),s.push(l[ue*3+1]),s.push(l[ue*3+2])}function ht(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qo[s.type]().fromJSON(s)),new gc(n,e.options)}}const Rp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],d=e[n*3+2],u=e[s*3],h=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-d),new fe(u,1-p),new fe(v,1-g)]:[new fe(a,1-l),new fe(f,1-d),new fe(h,1-p),new fe(m,1-g)]}};function Pp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ir extends Dr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ir(e.radius,e.detail)}}class _c extends qt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/t,d=new O,u=new fe,h=new O,p=new O,v=new O;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(p)}for(let _=0;_<=t;_++){const y=n+_*f*s,x=Math.sin(y),E=Math.cos(y);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*x,d.y=e[b].y,d.z=e[b].x*E,o.push(d.x,d.y,d.z),u.x=_/t,u.y=b/(e.length-1),a.push(u.x,u.y);const M=l[3*b+0]*x,S=l[3*b+1],A=l[3*b+0]*E;c.push(M,S,A)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const x=y+_*e.length,E=x,b=x+e.length,M=x+e.length+1,S=x+1;r.push(E,b,S),r.push(M,S,b)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.points,e.segments,e.phiStart,e.phiLength)}}class Ut extends Dr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ut(e.radius,e.detail)}}class Nr extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,d=e/a,u=t/l,h=[],p=[],v=[],m=[];for(let g=0;g<f;g++){const _=g*u-o;for(let y=0;y<c;y++){const x=y*d-r;p.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const y=_+c*g,x=_+c*(g+1),E=_+1+c*(g+1),b=_+1+c*g;h.push(y,x,b),h.push(x,E,b)}this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Os extends qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let d=e;const u=(t-e)/s,h=new O,p=new fe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,f.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const _=g+m,y=_,x=_+n+1,E=_+n+2,b=_+1;a.push(y,x,b),a.push(x,E,b)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bn extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],d=new O,u=new O,h=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],y=g/n,x=o+y*a,E=e*Math.cos(x),b=Math.sqrt(e*e-E*E);let M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let S=0;S<=t;S++){const A=S/t,C=s+A*r;d.x=-b*Math.cos(C),d.y=E,d.z=b*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(A+M,1-y),_.push(c++)}f.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const y=f[g][_+1],x=f[g][_],E=f[g+1][_],b=f[g+1][_+1];(g!==0||o>0)&&h.push(y,x,b),(g!==n-1||l<Math.PI)&&h.push(x,E,b)}this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class In extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],d=[],u=new O,h=new O,p=new O;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=s;g++){const _=g/s*r;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(h,u).normalize(),f.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class vc extends qt{constructor(e=new ju(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,l=new O,c=new fe;let f=new O;const d=[],u=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),g()}function m(y){f=e.getPointAt(y/t,f);const x=o.normals[y],E=o.binormals[y];for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,S=Math.sin(M),A=-Math.cos(M);l.x=A*x.x+S*E.x,l.y=A*x.y+S*E.y,l.z=A*x.z+S*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){const E=(s+1)*(y-1)+(x-1),b=(s+1)*y+(x-1),M=(s+1)*y+x,S=(s+1)*(y-1)+x;p.push(E,b,S),p.push(b,M,S)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vc(new qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(_h(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_h(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=Vs(i[t]);for(const s in n)e[s]=n[s]}return e}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function od(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const Dp={clone:Vs,merge:Mn};var Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Up extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gn extends Lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Op extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fp extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xc extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class kp extends xc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Va=new It,vh=new O,xh=new O;class ad{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(vh),xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Va,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xo=new O,Mo=new Gn,jn=new O;class ld extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,Mo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,Mo,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xo,Mo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,Mo,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new O,Mh=new fe,yh=new fe;class Bn extends ld{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,yh),t.subVectors(yh,Mh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Bp extends ad{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}}class ea extends xc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class cd extends ld{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zp extends ad{constructor(){super(new cd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sh extends xc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new zp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const bs=-90,Es=1;class Xl extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(bs,Es,e,t);s.layers=this.layers,this.add(s);const r=new Bn(bs,Es,e,t);r.layers=this.layers,this.add(r);const o=new Bn(bs,Es,e,t);o.layers=this.layers,this.add(o);const a=new Bn(bs,Es,e,t);a.layers=this.layers,this.add(a);const l=new Bn(bs,Es,e,t);l.layers=this.layers,this.add(l);const c=new Bn(bs,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Hp extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const bh=new It;class Gp{constructor(e,t,n=0,s=1/0){this.ray=new uc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return ql(e,this,n,t),n.sort(Eh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ql(e[s],this,n,t);return n.sort(Eh),n}}function Eh(i,e){return i.distance-e.distance}function ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ql(r[o],e,t,!0)}}class $o{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const wh=new O,yo=new O,ws=new O,Ts=new O,Wa=new O,Vp=new O,Wp=new O;class Xp{constructor(e=new O,t=new O){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){wh.subVectors(e,this.start),yo.subVectors(this.end,this.start);const n=yo.dot(yo);if(n===0)return 0;let r=yo.dot(wh)/n;return t&&(r=Je(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Vp,n=Wp){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,f=e.end;ws.subVectors(c,a),Ts.subVectors(f,l),Wa.subVectors(a,l);const d=ws.dot(ws),u=Ts.dot(Ts),h=Ts.dot(Wa);if(d<=s&&u<=s)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(d<=s)r=0,o=h/u,o=Je(o,0,1);else{const p=ws.dot(Wa);if(u<=s)o=0,r=Je(-p/d,0,1);else{const v=ws.dot(Ts),m=d*u-v*v;m!==0?r=Je((v*h-p*u)/m,0,1):r=0,o=(v*r+h)/u,o<0?(o=0,r=Je(-p/d,0,1)):o>1&&(o=1,r=Je((v-p)/d,0,1))}}return t.copy(a).addScaledVector(ws,r),n.copy(l).addScaledVector(Ts,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class qp extends Xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Th(i,e,t,n){const s=$p(n);switch(t){case Lu:return i*e;case Iu:return i*e/s.components*s.byteLength;case ic:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case Du:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case rc:return i*e*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case _l:case xl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case zo:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Fl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $p(i){switch(i){case Fn:case Au:return{byteLength:1,components:1};case yr:case Cu:case li:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case ai:case ec:case ii:return{byteLength:4,components:1};case Ru:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);function hd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yp(i){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const f=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,f);else{d.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<d.length;h++){const p=d[u],v=d[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let h=0,p=d.length;h<p;h++){const v=d[h];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$m=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,y_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Kp,alphahash_pars_fragment:Zp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:jp,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:vm,defaultnormal_vertex:xm,displacementmap_pars_vertex:Mm,displacementmap_vertex:ym,emissivemap_fragment:Sm,emissivemap_pars_fragment:bm,colorspace_fragment:Em,colorspace_pars_fragment:wm,envmap_fragment:Tm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Cm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Im,fog_pars_fragment:Nm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Om,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:km,lights_pars_begin:Bm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:$m,lights_fragment_maps:Ym,lights_fragment_end:Km,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:yg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Eg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ig,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Og,skinnormal_vertex:Fg,specularmap_fragment:kg,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:$g,background_vert:Yg,background_frag:Kg,backgroundCube_vert:Zg,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:jg,depth_vert:e_,depth_frag:t_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:__,meshphysical_vert:v_,meshphysical_frag:x_,meshtoon_vert:M_,meshtoon_frag:y_,points_vert:S_,points_frag:b_,shadow_vert:E_,shadow_frag:w_,sprite_vert:T_,sprite_frag:A_},Le={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ni={basic:{uniforms:Mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Mn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Mn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new xt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Mn([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Mn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Mn([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Mn([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Mn([Le.common,Le.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Mn([Le.lights,Le.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ni.physical={uniforms:Mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const So={r:0,b:0,g:0},C_=new It,ud=new nt;ud.set(-1,0,0,0,1,0,0,0,1);function R_(i,e,t,n,s,r){const o=new xt(0);let a=s===!0?0:1,l,c,f=null,d=0,u=null;function h(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const x=_.backgroundBlurriness>0;y=e.get(y,x)}return y}function p(_){let y=!1;const x=h(_);x===null?m(o,a):x&&x.isColor&&(m(x,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,y){const x=h(y);x&&x.isCubeTexture?(c===void 0&&(c=new it(new Zt(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Vs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Rt,(f!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new it(new Nr(2,2),new Vi({name:"BackgroundMaterial",uniforms:Vs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(So,od(i)),t.buffers.color.setClear(So.r,So.g,So.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:v,dispose:g}}function P_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(L,U,I,P,G){let $=!1;const W=d(L,P,I,U);r!==W&&(r=W,c(r.object)),$=h(L,P,I,G),$&&p(L,P,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(L,U,I,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function d(L,U,I,P){const G=P.wireframe===!0;let $=n[U.id];$===void 0&&($={},n[U.id]=$);const W=L.isInstancedMesh===!0?L.id:0;let ee=$[W];ee===void 0&&(ee={},$[W]=ee);let Y=ee[I.id];Y===void 0&&(Y={},ee[I.id]=Y);let te=Y[G];return te===void 0&&(te=u(l()),Y[G]=te),te}function u(L){const U=[],I=[],P=[];for(let G=0;G<t;G++)U[G]=0,I[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:P,object:L,attributes:{},index:null}}function h(L,U,I,P){const G=r.attributes,$=U.attributes;let W=0;const ee=I.getAttributes();for(const Y in ee)if(ee[Y].location>=0){const se=G[Y];let _e=$[Y];if(_e===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor)),se===void 0||se.attribute!==_e||_e&&se.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function p(L,U,I,P){const G={},$=U.attributes;let W=0;const ee=I.getAttributes();for(const Y in ee)if(ee[Y].location>=0){let se=$[Y];se===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));const _e={};_e.attribute=se,se&&se.data&&(_e.data=se.data),G[Y]=_e,W++}r.attributes=G,r.attributesNum=W,r.index=P}function v(){const L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){const I=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;I[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),G[L]!==U&&(i.vertexAttribDivisor(L,U),G[L]=U)}function _(){const L=r.newAttributes,U=r.enabledAttributes;for(let I=0,P=U.length;I<P;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function y(L,U,I,P,G,$,W){W===!0?i.vertexAttribIPointer(L,U,I,G,$):i.vertexAttribPointer(L,U,I,P,G,$)}function x(L,U,I,P){v();const G=P.attributes,$=I.getAttributes(),W=U.defaultAttributeValues;for(const ee in $){const Y=$[ee];if(Y.location>=0){let te=G[ee];if(te===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){const se=te.normalized,_e=te.itemSize,Z=e.get(te);if(Z===void 0)continue;const V=Z.buffer,de=Z.type,ve=Z.bytesPerElement,De=de===i.INT||de===i.UNSIGNED_INT||te.gpuType===ec;if(te.isInterleavedBufferAttribute){const ge=te.data,Ue=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ct=te.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let He=0;He<Y.locationSize;He++)g(Y.location+He,ge.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let He=0;He<Y.locationSize;He++)m(Y.location+He);i.bindBuffer(i.ARRAY_BUFFER,V);for(let He=0;He<Y.locationSize;He++)y(Y.location+He,_e/Y.locationSize,de,se,Ue*ve,(ct+_e/Y.locationSize*He)*ve,De)}else{if(te.isInstancedBufferAttribute){for(let ge=0;ge<Y.locationSize;ge++)g(Y.location+ge,te.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ge=0;ge<Y.locationSize;ge++)m(Y.location+ge);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ge=0;ge<Y.locationSize;ge++)y(Y.location+ge,_e/Y.locationSize,de,se,_e*ve,_e/Y.locationSize*ge*ve,De)}}else if(W!==void 0){const se=W[ee];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}_()}function E(){A();for(const L in n){const U=n[L];for(const I in U){const P=U[I];for(const G in P){const $=P[G];for(const W in $)f($[W].object),delete $[W];delete P[G]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;const U=n[L.id];for(const I in U){const P=U[I];for(const G in P){const $=P[G];for(const W in $)f($[W].object),delete $[W];delete P[G]}}delete n[L.id]}function M(L){for(const U in n){const I=n[U];for(const P in I){const G=I[P];if(G[L.id]===void 0)continue;const $=G[L.id];for(const W in $)f($[W].object),delete $[W];delete G[L.id]}}}function S(L){for(const U in n){const I=n[U],P=L.isInstancedMesh===!0?L.id:0,G=I[P];if(G!==void 0){for(const $ in G){const W=G[$];for(const ee in W)f(W[ee].object),delete W[ee];delete G[$]}delete I[P],Object.keys(I).length===0&&delete n[U]}}}function A(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function L_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let h=0;h<f;h++)u+=c[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function D_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==si&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const S=M===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Fn&&M!==ii&&!S&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(Ze("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:b}}function I_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ti,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||n!==0||s;return s=u,n=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,h){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{const _=r?0:n,y=_*4;let x=g.clippingState||null;l.value=x,x=f(p,u,y,h);for(let E=0;E!==y;++E)x[E]=t[E];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,h,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=h+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=h;y!==v;++y,x+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Mc extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Ns});r.uniforms.tEquirect.value=t;const o=new it(s,r),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Pn),new Xl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ah=256,N_=3,U_=20,dd=256,fd=16,O_=3,F_=new O,k_=new xt;class Yo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new it(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=F_}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(k_));const m=new Xl(n,s,f);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ah,ku(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===Mr?this._setSize(e.image.length===0?Ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ch(e,!1,!1),n=Math.log2(e)-N_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ch(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bs||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=z_());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fd);for(let o=0;o<=n;o++){const a=Yo.lodToRoughness(o,n);if(o>n-O_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(dd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Ch(i,e,t){return new Mc(i,{minFilter:Fi,generateMipmaps:e,type:li,colorSpace:Go,depthBuffer:t})}function Ur(i,e,t){return new Vi({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Ln,blending:Ns,depthTest:!1,depthWrite:!1})}function B_(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function z_(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function H_(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function Rh(){return Ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ph(){return Ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?o(u):r(u)}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===ga||h===_a)if(e.has(u)){const p=e.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Mc(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,p=h===ga||h===_a,v=h===Bs||h===Mr;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Yo(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Yo(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,h){return h===ga?u.mapping=Bs:h===_a&&(u.mapping=Mr),u}function l(u){let h=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&h++;return h===p}function c(u){const h=u.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(u){const h=u.target;h.removeEventListener("dispose",f);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Io("WebGLRenderer: "+n+" extension not supported."),s}}}function W_(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function f(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Wu:Vu,x=new y(Math.ceil(_/3)*6,1),E=x.array;if(v!==null){const M=v.array;g=v.version;for(let S=0,A=0;S<_;S+=3){const C=M[S+0],L=M[S+1],U=M[S+2];E[A++]=C,E[A++]=L,E[A++]=L,E[A++]=U,E[A++]=U,E[A++]=C}}else{g=m.version;for(let M=0,S=0;M<_;M+=3){const A=M+0,C=M+1,L=M+2;E[S++]=A,E[S++]=C,E[S++]=C,E[S++]=L,E[S++]=L,E[S++]=A}}x.version=g;const b=r.get(p);b&&e.remove(b),r.set(p,x)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:u,dispose:h}}function X_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,d*o,h),t.update(u,n,h))}function f(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,h);let v=0;for(let m=0;m<h;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function q_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,e,t){const n=new WeakMap,s=new kt;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let A=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*E*4*d),M=new Hu(b,x,E,d);M.type=ii,M.needsUpdate=!0;const S=y*4;for(let C=0;C<d;C++){const L=m[C],U=g[C],I=_[C],P=x*E*4*C;for(let G=0;G<L.count;G++){const $=G*S;h===!0&&(s.fromBufferAttribute(L,G),b[P+$+0]=s.x,b[P+$+1]=s.y,b[P+$+2]=s.z,b[P+$+3]=0),p===!0&&(s.fromBufferAttribute(U,G),b[P+$+4]=s.x,b[P+$+5]=s.y,b[P+$+6]=s.z,b[P+$+7]=0),v===!0&&(s.fromBufferAttribute(I,G),b[P+$+8]=s.x,b[P+$+9]=s.y,b[P+$+10]=s.z,b[P+$+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new fe(x,E)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y_(i,e,t,n,s){let r=new WeakMap;function o(c){const f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return u}function a(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const K_={[Mu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Z_(i,e,t,n,s,r){const o=new oi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new qt;f.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new rt([0,2,0,0,2,0],2));const d=new Up({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(f,d),h=new cd(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,y=[],x=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let M=0;M<y.length;M++){const S=y[M];S.setSize&&S.setSize(E,b)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;const b=o.width,M=o.height;y.length>0&&a===null&&(a=new oi(b,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new oi(b,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Hs(b,M),r===!0&&(c.format=ki,c.type=zs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<y.length;A++){const C=y[A];C.setSize&&C.setSize(b,M),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,b){if(m||E.toneMapping===yi&&y.length===0)return!1;if(_=b,b!==null){const M=b.width,S=b.height;(o.width!==M||o.height!==S)&&this.setSize(M,S)}return x===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=yi,!0},this.hasRenderPass=function(){return x},this.end=function(E,b){E.toneMapping=g,m=!0;let M=o,S=a;for(let A=0;A<y.length;A++){const C=y[A];C.enabled!==!1&&(C.render(E,S,M,b),C.needsSwap!==!1&&(M=S,S=S===a?l:a))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,d.defines={},St.getTransfer(p)===Rt&&(d.defines.SRGB_TRANSFER="");const A=K_[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(_),E.render(u,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const pd=new _n,md=new Hs(1,1),gd=new $u(1),_d=new Hu,vd=new O0,xd=new Xu,Lh=[],Dh=[],Ih=new Float32Array(16),Nh=new Float32Array(9),Uh=new Float32Array(4);function Xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ta(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function tv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),jt(t,n)}}function nv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),jt(t,n)}}function iv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),jt(t,n)}}function sv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function na(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function dv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=na(md):r=pd,t.setTexture2D(e||r,s)}function fv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vd,s)}function pv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=na(gd):r=xd,t.setTextureCube(e||r,s)}function mv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_d,s)}function gv(i){switch(i){case 5126:return J_;case 35664:return Q_;case 35665:return j_;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(i,e){i.uniform1fv(this.addr,e)}function vv(i,e){const t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function xv(i,e){const t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Mv(i,e){const t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function yv(i,e){const t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sv(i,e){const t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bv(i,e){const t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ev(i,e){i.uniform1iv(this.addr,e)}function wv(i,e){i.uniform2iv(this.addr,e)}function Tv(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Cv(i,e){i.uniform1uiv(this.addr,e)}function Rv(i,e){i.uniform2uiv(this.addr,e)}function Pv(i,e){i.uniform3uiv(this.addr,e)}function Lv(i,e){i.uniform4uiv(this.addr,e)}function Dv(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=na(md):o=pd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Iv(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vd,r[o])}function Nv(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=na(gd):o=xd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Uv(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_d,r[o])}function Ov(i){switch(i){case 5126:return _v;case 35664:return vv;case 35665:return xv;case 35666:return Mv;case 35674:return yv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return Ev;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Cv;case 36294:return Rv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}class Fv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}}class kv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ov(t.type)}}class Bv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function zv(i,e,t){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const r=Xa.exec(n),o=Xa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Oh(t,c===void 0?new Fv(a,i,e):new kv(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Bv(a),Oh(t,d)),t=d}}}class No{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);zv(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Fh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hv=37297;let Gv=0;function Vv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const kh=new nt;function Wv(i){St._getMatrix(kh,St.workingColorSpace,i);const e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vv(i.getShaderSource(e),a)}else return r}function Xv(i,e){const t=Wv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qv={[Mu]:"Linear",[yu]:"Reinhard",[Su]:"Cineon",[jl]:"ACESFilmic",[Eu]:"AgX",[wu]:"Neutral",[bu]:"Custom"};function $v(i,e){const t=qv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bo=new O;function Yv(){St.getLuminanceCoefficients(bo);const i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Zv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function or(i){return i!==""}function zh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(Qv,jv)}function jv(i,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $l(t)}const e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(e1,t1)}function t1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const n1={[cr]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function i1(i){return n1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const s1={[Mr]:"ENVMAP_MODE_REFRACTION"};function r1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const o1={[xu]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[e0]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o1[i.combine]||"ENVMAP_BLENDING_NONE"}function l1(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=i1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=r1(t),d=a1(t),u=Kv(t),h=Zv(r),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(or).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(or).join(`
`),m.length>0&&(m+=`
`)):(v=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),m=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?at.tonemapping_pars_fragment:"",t.toneMapping!==yi?$v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),o=$l(o),o=zh(o,t),o=Hh(o,t),a=$l(a),a=zh(a,t),a=Hh(a,t),o=Gh(o),a=Gh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+o,y=g+m+a,x=Fh(s,s.VERTEX_SHADER,_),E=Fh(s,s.FRAGMENT_SHADER,y);s.attachShader(p,x),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(E)||"",P=L.trim(),G=U.trim(),$=I.trim();let W=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,E);else{const Y=Bh(s,x,"vertex"),te=Bh(s,E,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Y+`
`+te)}else P!==""?Ze("WebGLProgram: Program Info Log:",P):(G===""||$==="")&&(ee=!1);ee&&(C.diagnostics={runnable:W,programLog:P,vertexShader:{log:G,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(x),s.deleteShader(E),M=new No(s,p),S=Jv(s,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Hv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=E,this}let c1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}}class u1{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}}function d1(i){return i===rs||i===zo||i===Ho}function f1(i,e,t,n,s,r){const o=new cc,a=new h1,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,A,C,L,U){const I=C.fog,P=L.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=e.get(M.envMap||G,$),ee=u[M.type];let Y=n.precision;M.precision!==null&&(Y=n.getMaxPrecision(M.precision),Y!==M.precision&&Ze("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));const te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=te!==void 0?te.length:0;let _e=0;P.morphAttributes.position!==void 0&&(_e=1),P.morphAttributes.normal!==void 0&&(_e=2),P.morphAttributes.color!==void 0&&(_e=3);let Z,V,de,ve;if(ee){const J=ni[ee];Z=J.vertexShader,V=J.fragmentShader}else{Z=M.vertexShader,V=M.fragmentShader;const J=a.getVertexShaderStage(M),yt=a.getFragmentShaderStage(M);a.update(M,J,yt),de=J.id,ve=yt.id}const De=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,ct=L.isBatchedMesh===!0,He=!!M.map,et=!!M.matcap,ht=!!W,ue=ht&&W.isPMREMTexture===!0,be=!!M.aoMap,Ee=!!M.lightMap,Ie=!!M.bumpMap&&M.wireframe===!1,Pe=!!M.normalMap,tt=!!M.displacementMap,Be=!!M.emissiveMap,ut=!!M.metalnessMap,ft=!!M.roughnessMap,Mt=M.anisotropy>0,z=M.clearcoat>0,Ht=M.diffuseRoughness>0,ot=M.dispersion>0,Ct=M.retroreflectivity>0,Ce=M.iridescence>0,Nt=M.sheen>0,We=M.transmission>0,Ye=Mt&&!!M.anisotropyMap,D=z&&!!M.clearcoatMap,w=z&&!!M.clearcoatNormalMap,K=z&&!!M.clearcoatRoughnessMap,me=Ht&&!!M.diffuseRoughnessMap,he=Ce&&!!M.iridescenceMap,Se=Ce&&!!M.iridescenceThicknessMap,Re=Nt&&!!M.sheenColorMap,re=Nt&&!!M.sheenRoughnessMap,oe=!!M.specularMap,Te=!!M.specularColorMap,F=!!M.specularIntensityMap,le=We&&!!M.transmissionMap,ie=We&&!!M.thicknessMap,Ae=!!M.gradientMap,xe=!!M.alphaMap,we=M.alphaTest>0,ze=!!M.alphaHash,q=!!M.extensions;let pe=yi;M.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ne=ue?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Qe={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:V,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:ct,batchingColor:ct&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:et,envMap:ht,envMapMode:ht&&W.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ne.length-1:null,envMapSize:ue?Ne[0].width:null,aoMap:be,lightMap:Ee,bumpMap:Ie,normalMap:Pe,displacementMap:tt,emissiveMap:Be,normalMapObjectSpace:Pe&&M.normalMapType===i0,normalMapTangentSpace:Pe&&M.normalMapType===Gl,packedNormalMap:Pe&&M.normalMapType===Gl&&d1(M.normalMap.format),metalnessMap:ut,roughnessMap:ft,anisotropy:Mt,anisotropyMap:Ye,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:K,diffuseRoughness:Ht,diffuseRoughnessMap:me,dispersion:ot,retroreflection:Ct,iridescence:Ce,iridescenceMap:he,iridescenceThicknessMap:Se,sheen:Nt,sheenColorMap:Re,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Te,specularIntensityMap:F,transmission:We,transmissionMap:le,thicknessMap:ie,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===hr&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:we,alphaHash:ze,combine:M.combine,mapUv:He&&h(M.map.channel),aoMapUv:be&&h(M.aoMap.channel),lightMapUv:Ee&&h(M.lightMap.channel),bumpMapUv:Ie&&h(M.bumpMap.channel),normalMapUv:Pe&&h(M.normalMap.channel),displacementMapUv:tt&&h(M.displacementMap.channel),emissiveMapUv:Be&&h(M.emissiveMap.channel),metalnessMapUv:ut&&h(M.metalnessMap.channel),roughnessMapUv:ft&&h(M.roughnessMap.channel),anisotropyMapUv:Ye&&h(M.anisotropyMap.channel),clearcoatMapUv:D&&h(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&h(M.diffuseRoughnessMap.channel),iridescenceMapUv:he&&h(M.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&h(M.sheenColorMap.channel),sheenRoughnessMapUv:re&&h(M.sheenRoughnessMap.channel),specularMapUv:oe&&h(M.specularMap.channel),specularColorMapUv:Te&&h(M.specularColorMap.channel),specularIntensityMapUv:F&&h(M.specularIntensityMap.channel),transmissionMapUv:le&&h(M.transmissionMap.channel),thicknessMapUv:ie&&h(M.thicknessMap.channel),alphaMapUv:xe&&h(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Pe||Mt),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(He||xe),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&Pe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:Be&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rn,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:q&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(q&&M.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function v(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(m(S,M),g(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function g(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function _(M){const S=u[M.type];let A;if(S){const C=ni[S];A=Dp.clone(C.uniforms)}else A=M.uniforms;return A}function y(M,S){let A=f.get(S);return A!==void 0?++A.usedTimes:(A=new l1(i,S,M,s),c.push(A),f.set(S,A)),A}function x(M){if(--M.usedTimes===0){const S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:b}}function p1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,p,v,m,g){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:h,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=_):(_.id=u.id,_.object=u,_.geometry=h,_.material=p,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),e++,_}function l(u,h,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const y=a(u,h,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(u,h,p,v,m,g){const _=a(u,h,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function f(u,h){t.length>1&&t.sort(u||m1),n.length>1&&n.sort(h||Wh),s.length>1&&s.sort(h||Wh)}function d(){for(let u=e,h=i.length;u<h;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function g1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xh,i.set(n,[o])):s>=r.length?(o=new Xh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new xt};break;case"SpotLight":t={position:new O,direction:new O,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function v1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let x1=0;function M1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y1(i){const e=new _1,t=v1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,r=new It,o=new It;function a(c){let f=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,_=0,y=0,x=0,E=0,b=0,M=0,S=0,A=0,C=0;c.sort(M1);for(let U=0,I=c.length;U<I;U++){const P=c[U],G=P.color,$=P.intensity,W=P.distance;let ee=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===rs?ee=P.shadow.map.texture:ee=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=G.r*$,d+=G.g*$,u+=G.b*$;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],$);C++}else if(P.isSunLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,se=t.get(P);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[p]=se,n.sunShadowMap[p]=ee;const _e=te.getViewportCount();for(let Z=0;Z<_e;Z++)n.sunShadowMatrix[v+Z]=te.getMatrix(Z),n.sunShadowCascade[v+Z]=te._cascadeData[Z];v+=_e,p++}n.sun[h]=Y,h++}else if(P.isDirectionalLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,se=t.get(P);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=Y,m++}else if(P.isSpotLight){const Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(G).multiplyScalar($),Y.distance=W,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[_]=Y;const te=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,te.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=te.matrix,P.castShadow){const se=t.get(P);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=ee,M++}_++}else if(P.isRectAreaLight){const Y=e.get(P);Y.color.copy(G).multiplyScalar($),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=Y,y++}else if(P.isPointLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const te=P.shadow,se=t.get(P);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=Y,g++}else if(P.isHemisphereLight){const Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar($),Y.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[x]=Y,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.sunLength!==h||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==y||L.hemiLength!==x||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==S||L.numLightProbes!==C)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.sunLength=h,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=y,L.hemiLength=x,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=S,L.numLightProbes=C,n.version=x1++)}function l(c,f){let d=0,u=0,h=0,p=0,v=0,m=0;const g=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const x=c[_];if(x.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),d++}else if(x.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(x.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function qh(i){const e=new y1(i),t=[],n=[],s=[];function r(d){f.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function S1(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qh(i),e.set(s,[a])):r>=o.length?(a=new qh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],T1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$h=new It,tr=new O,qa=new O;function A1(i,e,t){let n=new Er;const s=new fe,r=new fe,o=new kt,a=new Op,l=new Fp,c={},f=t.maxTextureSize,d={[ss]:Ln,[Ln]:ss,[Rn]:Rn},u=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:b1,fragmentShader:E1}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const p=new qt;p.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new it(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(b,M,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Nf&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const A=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ns),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=g!==this.type;I&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=b.length;P<G;P++){const $=b[P],W=$.shadow;if(W===void 0){Ze("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ee=W.getFrameExtents();s.multiply(ee),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ee.x),s.x=r.x*ee.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ee.y),s.y=r.y*ee.y,W.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sr){if($.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new oi(s.x,s.y,{format:rs,type:li,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Hs(s.x,s.y,ii),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Hi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln}else $.isPointLight?(W.map=new Mc(s.x),W.map.depthTexture=new $u(s.x,ai)):(W.map=new oi(s.x,s.y),W.map.depthTexture=new Hs(s.x,s.y,ai)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Hi,this.type===cr?(W.map.depthTexture.compareFunction=Y?Uu:Nu,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,S);const se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let _e=0;_e<te;_e++){const Z=W.getCamera(_e);if($.isPointLight){const V=W.camera,de=W.matrix,ve=$.distance||V.far;ve!==V.far&&(V.far=ve,V.updateProjectionMatrix()),tr.setFromMatrixPosition($.matrixWorld),V.position.copy(tr),qa.copy(V.position),qa.add(w1[_e]),V.up.copy(T1[_e]),V.lookAt(qa),V.updateMatrixWorld(),de.makeTranslation(-tr.x,-tr.y,-tr.z),$h.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W._frustum.setFromProjectionMatrix($h,V.coordinateSystem,V.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(W.map),i.clear());const V=W.getViewport(_e);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(o)}n=W.getFrustum(_e),x(M,S,Z,$,se,this.type)}W.isPointLightShadow!==!0&&this.type===sr&&_(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,C,L)};function _(b,M){const S=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new oi(s.x,s.y,{format:rs,type:li}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,S,u,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,S,h,v,null)}function y(b,M,S,A){let C=null;const L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const U=C.uuid,I=M.uuid;let P=c[U];P===void 0&&(P={},c[U]=P);let G=P[I];G===void 0&&(G=C.clone(),P[I]=G,M.addEventListener("dispose",E)),C=G}if(C.visible=M.visible,C.wireframe=M.wireframe,A===sr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:d[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=i.properties.get(C);U.light=S}return C}function x(b,M,S,A,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const P=e.update(b),G=b.material;if(Array.isArray(G)){const $=P.groups;for(let W=0,ee=$.length;W<ee;W++){const Y=$[W],te=G[Y.materialIndex];if(te&&te.visible){const se=y(b,te,A,L);b.onBeforeShadow(i,b,M,S,P,se,Y),i.renderBufferDirect(S,null,P,se,b,Y),b.onAfterShadow(i,b,M,S,P,se,Y)}}}else if(G.visible){const $=y(b,G,A,L);b.onBeforeShadow(i,b,M,S,P,$,null),i.renderBufferDirect(S,null,P,$,b,null),b.onAfterShadow(i,b,M,S,P,$,null)}}const I=b.children;for(let P=0,G=I.length;P<G;P++)x(I[P],M,S,A,C,L)}function E(b){b.target.removeEventListener("dispose",E);for(const S in c){const A=c[S],C=b.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function C1(i,e){function t(){let F=!1;const le=new kt;let ie=null;const Ae=new kt(0,0,0,0);return{setMask:function(xe){ie!==xe&&!F&&(i.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){F=xe},setClear:function(xe,we,ze,q,pe){pe===!0&&(xe*=q,we*=q,ze*=q),le.set(xe,we,ze,q),Ae.equals(le)===!1&&(i.clearColor(xe,we,ze,q),Ae.copy(le))},reset:function(){F=!1,ie=null,Ae.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,ie=null,Ae=null,xe=null;return{setReversed:function(we){if(le!==we){const ze=e.get("EXT_clip_control");we?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),le=we;const q=xe;xe=null,this.setClear(q)}},getReversed:function(){return le},setTest:function(we){we?ge(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(we){ie!==we&&!F&&(i.depthMask(we),ie=we)},setFunc:function(we){if(le&&(we=m0[we]),Ae!==we){switch(we){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=we}},setLocked:function(we){F=we},setClear:function(we){xe!==we&&(xe=we,le&&(we=1-we),i.clearDepth(we))},reset:function(){F=!1,ie=null,Ae=null,xe=null,le=!1}}}function s(){let F=!1,le=null,ie=null,Ae=null,xe=null,we=null,ze=null,q=null,pe=null;return{setTest:function(Ne){F||(Ne?ge(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Ne){le!==Ne&&!F&&(i.stencilMask(Ne),le=Ne)},setFunc:function(Ne,Qe,J){(ie!==Ne||Ae!==Qe||xe!==J)&&(i.stencilFunc(Ne,Qe,J),ie=Ne,Ae=Qe,xe=J)},setOp:function(Ne,Qe,J){(we!==Ne||ze!==Qe||q!==J)&&(i.stencilOp(Ne,Qe,J),we=Ne,ze=Qe,q=J)},setLocked:function(Ne){F=Ne},setClear:function(Ne){pe!==Ne&&(i.clearStencil(Ne),pe=Ne)},reset:function(){F=!1,le=null,ie=null,Ae=null,xe=null,we=null,ze=null,q=null,pe=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let f={},d={},u={},h=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,x=null,E=null,b=null,M=null,S=new xt(0,0,0),A=0,C=!1,L=null,U=null,I=null,P=null,G=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ee=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ee>=2);let te=null,se={};const _e=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),V=new kt().fromArray(_e),de=new kt().fromArray(Z);function ve(F,le,ie,Ae){const xe=new Uint8Array(4),we=i.createTexture();i.bindTexture(F,we),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(le+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return we}const De={};De[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(xr),Ie(!1),Pe(Gc),ge(i.CULL_FACE),be(Ns);function ge(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Ue(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function ct(F,le){return u[F]!==le?(i.bindFramebuffer(F,le),u[F]=le,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function He(F,le){let ie=p,Ae=!1;if(F){ie=h.get(le),ie===void 0&&(ie=[],h.set(le,ie));const xe=F.textures;if(ie.length!==xe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ze=xe.length;we<ze;we++)ie[we]=i.COLOR_ATTACHMENT0+we;ie.length=xe.length,Ae=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ie)}function et(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const ht={[Cs]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};ht[kf]=i.MIN,ht[Bf]=i.MAX;const ue={[zf]:i.ZERO,[Hf]:i.ONE,[Gf]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[Yf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Vf]:i.ONE_MINUS_SRC_COLOR,[vu]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function be(F,le,ie,Ae,xe,we,ze,q,pe,Ne){if(F===Ns){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),F!==Uf){if(F!==g||Ne!==C){if((_!==Cs||E!==Cs)&&(i.blendEquation(i.FUNC_ADD),_=Cs,E=Cs),Ne)switch(F){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",F);break}else switch(F){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",F);break}y=null,x=null,b=null,M=null,S.set(0,0,0),A=0,g=F,C=Ne}return}xe=xe||le,we=we||ie,ze=ze||Ae,(le!==_||xe!==E)&&(i.blendEquationSeparate(ht[le],ht[xe]),_=le,E=xe),(ie!==y||Ae!==x||we!==b||ze!==M)&&(i.blendFuncSeparate(ue[ie],ue[Ae],ue[we],ue[ze]),y=ie,x=Ae,b=we,M=ze),(q.equals(S)===!1||pe!==A)&&(i.blendColor(q.r,q.g,q.b,pe),S.copy(q),A=pe),g=F,C=!1}function Ee(F,le){F.side===Rn?Ue(i.CULL_FACE):ge(i.CULL_FACE);let ie=F.side===Ln;le&&(ie=!ie),Ie(ie),F.blending===hr&&F.transparent===!1?be(Ns):be(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ae=F.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function Pe(F){F!==Df?(ge(i.CULL_FACE),F!==U&&(F===Gc?i.cullFace(i.BACK):F===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),U=F}function tt(F){F!==I&&(W&&i.lineWidth(F),I=F)}function Be(F,le,ie){F?(ge(i.POLYGON_OFFSET_FILL),(P!==le||G!==ie)&&(P=le,G=ie,o.getReversed()&&(le=-le,ie=-ie),i.polygonOffset(le,ie))):Ue(i.POLYGON_OFFSET_FILL)}function ut(F){F?ge(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ft(F){F===void 0&&(F=i.TEXTURE0+$-1),te!==F&&(i.activeTexture(F),te=F)}function Mt(F,le,ie){ie===void 0&&(te===null?ie=i.TEXTURE0+$-1:ie=te);let Ae=se[ie];Ae===void 0&&(Ae={type:void 0,texture:void 0},se[ie]=Ae),(Ae.type!==F||Ae.texture!==le)&&(te!==ie&&(i.activeTexture(ie),te=ie),i.bindTexture(F,le||De[F]),Ae.type=F,Ae.texture=le)}function z(){const F=se[te];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function Ye(){try{i.texStorage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function D(){try{i.texStorage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function w(){try{i.texImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function me(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function he(F,le){d[F]!==le&&(i.pixelStorei(F,le),d[F]=le)}function Se(F){V.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function Re(F){de.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function re(F,le){let ie=c.get(le);ie===void 0&&(ie=new WeakMap,c.set(le,ie));let Ae=ie.get(F);Ae===void 0&&(Ae=i.getUniformBlockIndex(le,F.name),i.uniformBlockBinding(le,Ae,Ae),ie.set(F,Ae))}function oe(F,le,ie){const xe=c.get(le).get(F);l[xe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ie),l[xe]=ie)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},te=null,se={},u={},l={},h=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,x=null,E=null,b=null,M=null,S=new xt(0,0,0),A=0,C=!1,L=null,U=null,I=null,P=null,G=null,V.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ue,bindFramebuffer:ct,drawBuffers:He,useProgram:et,setBlending:be,setMaterial:Ee,setFlipSided:Ie,setCullFace:Pe,setLineWidth:tt,setPolygonOffset:Be,setScissorTest:ut,activeTexture:ft,bindTexture:Mt,unbindTexture:z,compressedTexImage2D:Ht,compressedTexImage3D:ot,texImage2D:w,texImage3D:K,pixelStorei:he,getParameter:me,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Ye,texStorage3D:D,texSubImage2D:Ct,texSubImage3D:Ce,compressedTexSubImage2D:Nt,compressedTexSubImage3D:We,scissor:Se,viewport:Re,reset:Te}}function R1(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,f=new WeakMap,d=new Set;let u;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return m?new OffscreenCanvas(D,w):Wo("canvas")}function _(D,w,K){let me=1;const he=Ye(D);if((he.width>K||he.height>K)&&(me=K/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Se=Math.floor(me*he.width),Re=Math.floor(me*he.height);u===void 0&&(u=g(Se,Re));const re=w?g(Se,Re):u;return re.width=Se,re.height=Re,re.getContext("2d").drawImage(D,0,0,Se,Re),Ze("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Se+"x"+Re+")."),re}else return"data"in D&&Ze("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),D;return D}function y(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,w,K,me,he,Se=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Re;me&&(Re=e.get("EXT_texture_norm16"),Re||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=w;if(w===i.RED&&(K===i.FLOAT&&(re=i.R32F),K===i.HALF_FLOAT&&(re=i.R16F),K===i.UNSIGNED_BYTE&&(re=i.R8),K===i.UNSIGNED_SHORT&&Re&&(re=Re.R16_EXT),K===i.SHORT&&Re&&(re=Re.R16_SNORM_EXT)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.R8UI),K===i.UNSIGNED_SHORT&&(re=i.R16UI),K===i.UNSIGNED_INT&&(re=i.R32UI),K===i.BYTE&&(re=i.R8I),K===i.SHORT&&(re=i.R16I),K===i.INT&&(re=i.R32I)),w===i.RG&&(K===i.FLOAT&&(re=i.RG32F),K===i.HALF_FLOAT&&(re=i.RG16F),K===i.UNSIGNED_BYTE&&(re=i.RG8),K===i.UNSIGNED_SHORT&&Re&&(re=Re.RG16_EXT),K===i.SHORT&&Re&&(re=Re.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RG8UI),K===i.UNSIGNED_SHORT&&(re=i.RG16UI),K===i.UNSIGNED_INT&&(re=i.RG32UI),K===i.BYTE&&(re=i.RG8I),K===i.SHORT&&(re=i.RG16I),K===i.INT&&(re=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RGB8UI),K===i.UNSIGNED_SHORT&&(re=i.RGB16UI),K===i.UNSIGNED_INT&&(re=i.RGB32UI),K===i.BYTE&&(re=i.RGB8I),K===i.SHORT&&(re=i.RGB16I),K===i.INT&&(re=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),K===i.UNSIGNED_INT&&(re=i.RGBA32UI),K===i.BYTE&&(re=i.RGBA8I),K===i.SHORT&&(re=i.RGBA16I),K===i.INT&&(re=i.RGBA32I)),w===i.RGB&&(K===i.UNSIGNED_SHORT&&Re&&(re=Re.RGB16_EXT),K===i.SHORT&&Re&&(re=Re.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),w===i.RGBA){const oe=Se?Vo:St.getTransfer(he);K===i.FLOAT&&(re=i.RGBA32F),K===i.HALF_FLOAT&&(re=i.RGBA16F),K===i.UNSIGNED_BYTE&&(re=oe===Rt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Re&&(re=Re.RGBA16_EXT),K===i.SHORT&&Re&&(re=Re.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(D,w){let K;return D?w===null||w===ai||w===zs?K=i.DEPTH24_STENCIL8:w===ii?K=i.DEPTH32F_STENCIL8:w===yr&&(K=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ai||w===zs?K=i.DEPTH_COMPONENT24:w===ii?K=i.DEPTH_COMPONENT32F:w===yr&&(K=i.DEPTH_COMPONENT16),K}function S(D,w){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function A(D){const w=new WeakRef(D);n.get(D).__ref=w,p.add(w),v.register(D,w,w)}function C(D){const w=n.get(D).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function L(D){I(D.target)}function U(D){P(D.target)}function I(D){D.removeEventListener("dispose",L),C(D),$(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&d.delete(D)}function P(D){D.removeEventListener("dispose",U),C(D),ee(D)}function G(){for(const D of p){const w=D.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):I(w))}p.clear(),d.clear()}function $(D){const w=n.get(D);if(w.__webglInit===void 0)return;const K=D.source,me=h.get(K);if(me){const he=me[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&W(D),Object.keys(me).length===0&&h.delete(K)}n.remove(D)}function W(D){const w=n.get(D);i.deleteTexture(w.__webglTexture);const K=D.source,me=h.get(K);delete me[w.__cacheKey],o.memory.textures--}function ee(D){const w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();const K=D.depthTexture;if(K&&K.renderTarget===D&&I(K),D.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let Se=0;Se<w.__webglFramebuffer[he].length;Se++)i.deleteFramebuffer(w.__webglFramebuffer[he][Se]);else i.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)i.deleteFramebuffer(w.__webglFramebuffer[he]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const me=D.textures;for(let he=0,Se=me.length;he<Se;he++){const Re=n.get(me[he]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(me[he])}n.remove(D)}let Y=0;function te(){Y=0}function se(){return Y}function _e(D){Y=D}function Z(){const D=Y;return D>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,D}function V(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function de(D,w){const K=n.get(D);if(D.isVideoTexture&&Nt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){const me=D.image;if(me===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(K,D,w);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function ve(D,w){const K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Ee(K,D,w);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function De(D,w){const K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Ee(K,D,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function ge(D,w){const K=n.get(D);if(D.version>0&&K.__version!==D.version){Ie(K,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}const Ue={[Bo]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},ct={[ln]:i.NEAREST,[t0]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},He={[r0]:i.NEVER,[Ou]:i.ALWAYS,[o0]:i.LESS,[Nu]:i.LEQUAL,[a0]:i.EQUAL,[Uu]:i.GEQUAL,[l0]:i.GREATER,[c0]:i.NOTEQUAL};function et(D,w){if(w.type===ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===va||w.magFilter===Qr||w.magFilter===Fi||w.minFilter===Pn||w.minFilter===va||w.minFilter===Qr||w.minFilter===Fi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ue[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ue[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ue[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ct[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,He[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ln||w.minFilter!==Qr&&w.minFilter!==Fi||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(D,w){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",L),A(w));const me=w.source;let he=h.get(me);he===void 0&&(he={},h.set(me,he));const Se=V(w);if(Se!==D.__cacheKey){he[Se]===void 0&&(he[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),he[Se].usedTimes++;const Re=he[D.__cacheKey];Re!==void 0&&(he[D.__cacheKey].usedTimes--,Re.usedTimes===0&&W(w)),D.__cacheKey=Se,D.__webglTexture=he[Se].texture}return K}function ue(D,w,K){return Math.floor(Math.floor(D/K)/w)}function be(D,w,K,me){const Se=D.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,me,w.data);else{Se.sort((F,le)=>F.start-le.start);let Re=0;for(let F=1;F<Se.length;F++){const le=Se[Re],ie=Se[F],Ae=le.start+le.count,xe=ue(ie.start,w.width,4),we=ue(le.start,w.width,4);ie.start<=Ae+1&&xe===we&&ue(ie.start+ie.count-1,w.width,4)===xe?le.count=Math.max(le.count,ie.start+ie.count-le.start):(++Re,Se[Re]=ie)}Se.length=Re+1;const re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,le=Se.length;F<le;F++){const ie=Se[F],Ae=Math.floor(ie.start/4),xe=Math.ceil(ie.count/4),we=Ae%w.width,ze=Math.floor(Ae/w.width),q=xe,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,we,ze,q,pe,K,me,w.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Ee(D,w,K){let me=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=i.TEXTURE_3D);const he=ht(D,w),Se=w.source;t.bindTexture(me,D.__webglTexture,i.TEXTURE0+K);const Re=n.get(Se);if(Se.version!==Re.__version||he===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const pe=St.getPrimaries(St.workingColorSpace),Ne=w.colorSpace===Oi?null:St.getPrimaries(w.colorSpace),Qe=w.colorSpace===Oi||pe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=_(w.image,!1,s.maxTextureSize);oe=We(w,oe);const Te=r.convert(w.format,w.colorSpace),F=r.convert(w.type);let le=b(w.internalFormat,Te,F,w.normalized,w.colorSpace,w.isVideoTexture);et(me,w);let ie;const Ae=w.mipmaps,xe=w.isVideoTexture!==!0,we=Re.__version===void 0||he===!0,ze=Se.dataReady,q=S(w,oe);if(w.isDepthTexture)le=M(w.format===ki,w.type),we&&(xe?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,Te,F,null));else if(w.isDataTexture)if(Ae.length>0){xe&&we&&t.texStorage2D(i.TEXTURE_2D,q,le,Ae[0].width,Ae[0].height);for(let pe=0,Ne=Ae.length;pe<Ne;pe++)ie=Ae[pe],xe?ze&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,Te,F,ie.data):t.texImage2D(i.TEXTURE_2D,pe,le,ie.width,ie.height,0,Te,F,ie.data);w.generateMipmaps=!1}else xe?(we&&t.texStorage2D(i.TEXTURE_2D,q,le,oe.width,oe.height),ze&&be(w,oe,Te,F)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,Te,F,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,le,Ae[0].width,Ae[0].height,oe.depth);for(let pe=0,Ne=Ae.length;pe<Ne;pe++)if(ie=Ae[pe],w.format!==si)if(Te!==null)if(xe){if(ze)if(w.layerUpdates.size>0){const Qe=Th(ie.width,ie.height,w.format,w.type);for(const J of w.layerUpdates){const yt=ie.data.subarray(J*Qe/ie.data.BYTES_PER_ELEMENT,(J+1)*Qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,J,ie.width,ie.height,1,Te,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,oe.depth,Te,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,le,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,oe.depth,Te,F,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,le,ie.width,ie.height,oe.depth,0,Te,F,ie.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&we&&t.texStorage2D(i.TEXTURE_2D,q,le,Ae[0].width,Ae[0].height);for(let pe=0,Ne=Ae.length;pe<Ne;pe++)ie=Ae[pe],w.format!==si?Te!==null?xe?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,Te,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,le,ie.width,ie.height,0,ie.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ze&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,Te,F,ie.data):t.texImage2D(i.TEXTURE_2D,pe,le,ie.width,ie.height,0,Te,F,ie.data)}else if(w.isDataArrayTexture)if(xe){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,le,oe.width,oe.height,oe.depth),ze)if(w.layerUpdates.size>0){const pe=Th(oe.width,oe.height,w.format,w.type);for(const Ne of w.layerUpdates){const Qe=oe.data.subarray(Ne*pe/oe.data.BYTES_PER_ELEMENT,(Ne+1)*pe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,oe.width,oe.height,1,Te,F,Qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,F,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,Te,F,oe.data);else if(w.isData3DTexture)xe?(we&&t.texStorage3D(i.TEXTURE_3D,q,le,oe.width,oe.height,oe.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,F,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,Te,F,oe.data);else if(w.isFramebufferTexture){if(we)if(xe)t.texStorage2D(i.TEXTURE_2D,q,le,oe.width,oe.height);else{let pe=oe.width,Ne=oe.height;for(let Qe=0;Qe<q;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,le,pe,Ne,0,Te,F,null),pe>>=1,Ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),oe.parentNode!==pe){pe.appendChild(oe),d.add(w),pe.onpaint=Ne=>{const Qe=Ne.changedElements;for(const J of d)Qe.includes(J.image)&&(J.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{const Qe=i.RGBA,J=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,J,yt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(xe&&we){const pe=Ye(Ae[0]);t.texStorage2D(i.TEXTURE_2D,q,le,pe.width,pe.height)}for(let pe=0,Ne=Ae.length;pe<Ne;pe++)ie=Ae[pe],xe?ze&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te,F,ie):t.texImage2D(i.TEXTURE_2D,pe,le,Te,F,ie);w.generateMipmaps=!1}else if(xe){if(we){const pe=Ye(oe);t.texStorage2D(i.TEXTURE_2D,q,le,pe.width,pe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,F,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,Te,F,oe);y(w)&&w.mipmapsAutoUpdate===!0&&x(me),Re.__version=Se.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ie(D,w,K){if(w.image.length!==6)return;const me=ht(D,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);const Se=n.get(he);if(he.version!==Se.__version||me===!0){t.activeTexture(i.TEXTURE0+K);const Re=St.getPrimaries(St.workingColorSpace),re=w.colorSpace===Oi?null:St.getPrimaries(w.colorSpace),oe=w.colorSpace===Oi||Re===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const Te=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,le=[];for(let J=0;J<6;J++)!Te&&!F?le[J]=_(w.image[J],!0,s.maxCubemapSize):le[J]=F?w.image[J].image:w.image[J],le[J]=We(w,le[J]);const ie=le[0],Ae=r.convert(w.format,w.colorSpace),xe=r.convert(w.type);let we=b(w.internalFormat,Ae,xe,w.normalized,w.colorSpace);const ze=w.isVideoTexture!==!0,q=Se.__version===void 0||me===!0,pe=he.dataReady;let Ne=S(w,ie);et(i.TEXTURE_CUBE_MAP,w);let Qe;if(w.isDepthTexture){if(we=M(w.format===ki,w.type),q)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,ie.width,ie.height);else for(let J=0;J<6;J++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,we,ie.width,ie.height,0,Ae,xe,null)}else if(Te){ze&&q&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,we,ie.width,ie.height);for(let J=0;J<6;J++){Qe=le[J].mipmaps;for(let yt=0;yt<Qe.length;yt++){const mt=Qe[yt];w.format!==si?Ae!==null?ze?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,mt.width,mt.height,Ae,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,we,mt.width,mt.height,0,mt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,mt.width,mt.height,Ae,xe,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,we,mt.width,mt.height,0,Ae,xe,mt.data)}}}else{if(Qe=w.mipmaps,ze&&q){Qe.length>0&&Ne++;const J=Ye(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,we,J.width,J.height)}for(let J=0;J<6;J++)if(F){ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,le[J].width,le[J].height,Ae,xe,le[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,we,le[J].width,le[J].height,0,Ae,xe,le[J].data);for(let yt=0;yt<Qe.length;yt++){const $t=Qe[yt].image[J].image;ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,$t.width,$t.height,Ae,xe,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,we,$t.width,$t.height,0,Ae,xe,$t.data)}}else{ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,xe,le[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,we,Ae,xe,le[J]);for(let yt=0;yt<Qe.length;yt++){const mt=Qe[yt];ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,Ae,xe,mt.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,we,Ae,xe,mt.image[J])}}}y(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Se.__version=he.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Pe(D,w,K,me,he,Se){const Re=r.convert(K.format,K.colorSpace),re=r.convert(K.type),oe=b(K.internalFormat,Re,re,K.normalized,K.colorSpace),Te=n.get(w),F=n.get(K);if(F.__renderTarget=w,!Te.__hasExternalTextures){const le=Math.max(1,w.width>>Se),ie=Math.max(1,w.height>>Se);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Se,oe,le,ie,w.depth,0,Re,re,null):t.texImage2D(he,Se,oe,le,ie,0,Re,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ce(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,he,F.__webglTexture,0,Ct(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,he,F.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(D,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){const me=w.depthTexture,he=me&&me.isDepthTexture?me.type:null,Se=M(w.stencilBuffer,he),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),Se,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,D)}else{const me=w.textures;for(let he=0;he<me.length;he++){const Se=me[he],Re=r.convert(Se.format,Se.colorSpace),re=r.convert(Se.type),oe=b(Se.internalFormat,Re,re,Se.normalized,Se.colorSpace);Ce(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),oe,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(D,w,K){const me=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=n.get(w.depthTexture);he.__renderTarget=w;const Se=me?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||Se.width!==w.width||Se.height!==w.height)&&(Se.width=w.width,Se.height=w.height,w.depthTexture.needsUpdate=!0),me?ge(w.depthTexture,0):de(w.depthTexture,0);const Re=he.__webglTexture,re=Ct(w),oe=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Te=w.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hi)Ce(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,oe,Re,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,oe,Re,0);else if(w.depthTexture.format===ki)Ce(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,oe,Re,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,oe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(D){const w=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=me}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let me=0;me<6;me++)Be(w.__webglFramebuffer[me],D,me);else D.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],D,0):Be(w.__webglFramebuffer,D,0);else if(K){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=i.createRenderbuffer(),tt(w.__webglDepthbuffer[me],D,!1);else{const he=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Se)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),tt(w.__webglDepthbuffer,D,!1);else{const he=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(D,w,K){const me=n.get(D);w!==void 0&&Pe(me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ut(D)}function Mt(D){const w=D.texture,K=n.get(D),me=n.get(w);D.addEventListener("dispose",U),A(D);const he=D.textures,Se=D.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=w.version,o.memory.textures++),Se){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(w.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let oe=0;oe<w.mipmaps.length;oe++)K.__webglFramebuffer[re][oe]=i.createFramebuffer()}else K.__webglFramebuffer[re]=i.createFramebuffer()}else{if(w.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<w.mipmaps.length;re++)K.__webglFramebuffer[re]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Re)for(let re=0,oe=he.length;re<oe;re++){const Te=n.get(he[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ce(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){const oe=he[re];K.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[re]);const Te=r.convert(oe.format,oe.colorSpace),F=r.convert(oe.type),le=b(oe.internalFormat,Te,F,oe.normalized,oe.colorSpace,D.isXRRenderTarget===!0),ie=Ct(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,le,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,K.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),et(i.TEXTURE_CUBE_MAP,w);for(let re=0;re<6;re++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Pe(K.__webglFramebuffer[re][oe],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else Pe(K.__webglFramebuffer[re],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);y(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let re=0,oe=he.length;re<oe;re++){const Te=he[re],F=n.get(Te);let le=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,F.__webglTexture),et(le,Te),Pe(K.__webglFramebuffer,D,Te,i.COLOR_ATTACHMENT0+re,le,0),y(Te)&&x(le)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,me.__webglTexture),et(re,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Pe(K.__webglFramebuffer[oe],D,w,i.COLOR_ATTACHMENT0,re,oe);else Pe(K.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,re,0);y(w)?x(re):w.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ut(D)}function z(D){const w=D.textures;for(let K=0,me=w.length;K<me;K++){const he=w[K];if(y(he)&&he.mipmapsAutoUpdate===!0){const Se=E(D),Re=n.get(he).__webglTexture;t.bindTexture(Se,Re),x(Se),t.unbindTexture()}}}const Ht=[];function ot(D){if(D.samples>0){if(Ce(D)===!1){const w=D.textures,K=D.width,me=D.height;let he=i.COLOR_BUFFER_BIT;const Se=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(D),re=w.length>1;if(re)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const F=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,me,0,0,K,me,he,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ht.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const F=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ct(D){return Math.min(s.maxSamples,D.samples)}function Ce(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(D){const w=o.render.frame;f.get(D)!==w&&(f.set(D,w),D.update())}function We(D,w){const K=D.colorSpace,me=D.format,he=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Go&&K!==Oi&&(St.getTransfer(K)===Rt?(me!==si||he!==Fn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",K)),w}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=te,this.getTextureUnits=se,this.setTextureUnits=_e,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=De,this.setTextureCube=ge,this.rebindTextures=ft,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ce,this.dispose=G}function P1(i,e){function t(n,s=Oi){let r;const o=St.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Cu)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===si)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Iu)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Lo||n===Do)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===vl||n===xl||n===Ml||n===zo||n===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Dl||n===Il||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Fl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===zl||n===Ho||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vi({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N1 extends Xi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new I1,g={},_=t.getContextAttributes();let y=null,x=null;const E=[],b=[],M=new fe;let S=null,A=null;const C=new Bn;C.viewport=new kt;const L=new Bn;L.viewport=new kt;const U=[C,L],I=new Hp;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let de=E[V];return de===void 0&&(de=new wa,E[V]=de),de.getTargetRaySpace()},this.getControllerGrip=function(V){let de=E[V];return de===void 0&&(de=new wa,E[V]=de),de.getGripSpace()},this.getHand=function(V){let de=E[V];return de===void 0&&(de=new wa,E[V]=de),de.getHandSpace()};function $(V){const de=b.indexOf(V.inputSource);if(de===-1)return;const ve=E[de];ve!==void 0&&(ve.update(V.inputSource,V.frame,c||o),ve.dispatchEvent({type:V.type,data:V.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let V=0;V<E.length;V++){const de=b[V];de!==null&&(b[V]=null,E[V].disconnect(de))}P=null,G=null,m.reset();for(const V in g)delete g[V];if(e.setRenderTarget(y),h=null,u=null,d=null,s=null,x=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),A!==null){const V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,De=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=_.stencil?ki:Hi,De=_.stencil?zs:ai);const Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new oi(u.textureWidth,u.textureHeight,{format:si,type:Fn,depthTexture:new Hs(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new oi(h.framebufferWidth,h.framebufferHeight,{format:si,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(V){for(let de=0;de<V.removed.length;de++){const ve=V.removed[de],De=b.indexOf(ve);De>=0&&(b[De]=null,E[De].disconnect(ve))}for(let de=0;de<V.added.length;de++){const ve=V.added[de];let De=b.indexOf(ve);if(De===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=b.length){b.push(ve),De=Ue;break}else if(b[Ue]===null){b[Ue]=ve,De=Ue;break}if(De===-1)break}const ge=E[De];ge&&ge.connect(ve)}}function Y(V,de){de===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(de.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let de=V.near,ve=V.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),I.near=L.near=C.near=de,I.far=L.far=C.far=ve,(P!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,G=I.far),I.layers.mask=V.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;const De=V.parent,ge=I.cameras;Y(I,De);for(let Ue=0;Ue<ge.length;Ue++)Y(ge[Ue],De);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),te(V,I,De)};function te(V,de,ve){ve===null?V.matrix.copy(de.matrixWorld):(V.matrix.copy(ve.matrixWorld),V.matrix.invert(),V.matrix.multiply(de.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(de.projectionMatrix),V.projectionMatrixInverse.copy(de.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=br*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(V){return g[V]};let se=null;function _e(V,de){if(f=de.getViewerPose(c||o),p=de,f!==null){const ve=f.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let De=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,De=!0);for(let He=0;He<ve.length;He++){const et=ve[He];let ht=null;if(h!==null)ht=h.getViewport(et);else{const be=d.getViewSubImage(u,et);ht=be.viewport,He===0&&(e.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(x))}let ue=U[He];ue===void 0&&(ue=new Bn,ue.layers.enable(He),ue.viewport=new kt,U[He]=ue),ue.matrix.fromArray(et.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(et.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ht.x,ht.y,ht.width,ht.height),He===0&&(I.matrix.copy(ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),De===!0&&I.cameras.push(ue)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const He=d.getDepthInformation(ve[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<ve.length;He++){const et=ve[He].camera;if(et){let ht=g[et];ht||(ht=new Yu,g[et]=ht);const ue=d.getCameraImage(et);ht.sourceTexture=ue}}}}for(let ve=0;ve<E.length;ve++){const De=b[ve],ge=E[ve];De!==null&&ge!==void 0&&ge.update(De,de,c||o)}se&&se(V,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}const Z=new hd;Z.setAnimationLoop(_e),this.setAnimationLoop=function(V){se=V},this.dispose=function(){}}}const U1=new It,Md=new nt;Md.set(-1,0,0,0,1,0,0,0,1);function O1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,od(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&h(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Md),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,e,t,n){let s={},r={};function o(_,y){const x=y.program;n.uniformBlockBinding(_,x,s[_.id])}function a(_,y){let x=s[_.id];x===void 0&&(p(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(_,E);const b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){const y=i.createBuffer(),x=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){const y=s[_.id],x=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,M=x.length;b<M;b++){const S=x[b];if(Array.isArray(S))for(let A=0,C=S.length;A<C;A++)f(S[A],b,A,E);else f(S,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,x,E){if(u(_,y,x,E)===!0){const b=_.__offset,M=_.value;if(Array.isArray(M)){let S=0;for(let A=0;A<M.length;A++){const C=M[A],L=v(C,!0);d(C,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function d(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function u(_,y,x,E){const b=_.value,M=y+"_"+x;if(Array.isArray(b)){E[M]===void 0&&(E[M]=[]);const S=E[M];let A=!1;for(let C=0;C<b.length;C++)h(b[C],S,C)===!0&&(A=!0);return A}return h(b,E,M)}function h(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{const E=y[x];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){const y=_.uniforms;let x=0;const E=16;for(let M=0,S=y.length;M<S;M++){const A=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,L=A.length;C<L;C++){const U=A[C],I=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(y[M])||Array.isArray(U.value);let G=x;for(let W=0,ee=I.length;W<ee;W++){const Y=I[W],te=v(Y,P),se=x%E,_e=se%te.boundary,Z=se+_e;x+=_e,Z!==0&&E-Z<te.storage&&(x+=E-Z),W===0&&(G=x),x+=te.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((x-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const b=x%E;return b>0&&(x+=E-b),_.__size=x,_.__cache={},this}function v(_,y){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(_){const y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}const k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ei=null;function B1(){return ei===null&&(ei=new Q0(k1,16,16,rs,li),ei.name="DFG_LUT",ei.minFilter=Pn,ei.magFilter=Pn,ei.wrapS=Mi,ei.wrapT=Mi,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}class z1{constructor(e={}){const{canvas:t=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:h=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=h,m=new Set([rc,sc,ic]),g=new Set([Fn,ai,yr,zs,tc,nc]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,b=null;const M=[],S=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,U=null,I=null,P=null,G=null;this._outputColorSpace=yn;let $=0,W=0,ee=null,Y=-1,te=null;const se=new kt,_e=new kt;let Z=null;const V=new xt(0);let de=0,ve=t.width,De=t.height,ge=1,Ue=null,ct=null;const He=new kt(0,0,ve,De),et=new kt(0,0,ve,De);let ht=!1;const ue=new Er,be=new dc;let Ee=!1,Ie=!1;const Pe=new It,tt=new O,Be=new kt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function Mt(){return ee===null?ge:1}let z=n;function Ht(T,B){return t.getContext(T,B)}let ot,Ct,Ce,Nt,We,Ye,D,w,K,me,he,Se,Re,re,oe,Te,F,le,ie,Ae,xe,we,ze;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ql}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",J,!1),z===null){const B="webgl2";if(z=Ht(B,T),z===null)throw Ht(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}q()}catch(T){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",J,!1),wt("WebGLRenderer: "+T.message),T}function q(){ot=new V_(z),ot.init(),xe=new P1(z,ot),Ct=new D_(z,ot,e,xe),Ce=new C1(z,ot),Ct.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),I=z.createFramebuffer(),P=z.createFramebuffer(),G=z.createFramebuffer(),Nt=new q_(z),We=new p1,Ye=new R1(z,ot,Ce,We,Ct,xe,Nt),D=new G_(C),w=new Yp(z),we=new P_(z,w),K=new W_(z,w,Nt,we),me=new Y_(z,K,w,we,Nt),le=new $_(z,Ct,Ye),oe=new I_(We),he=new f1(C,D,ot,Ct,we,oe),Se=new O1(C,We),Re=new g1,re=new S1(ot),F=new R_(C,D,Ce,me,p,l),Te=new A1(C,me,Ct),ze=new F1(z,Nt,Ct,Ce),ie=new L_(z,ot,Nt),Ae=new X_(z,ot,Nt),Nt.programs=he.programs,C.capabilities=Ct,C.extensions=ot,C.properties=We,C.renderLists=Re,C.shadowMap=Te,C.state=Ce,C.info=Nt}v!==Fn&&(A=new Z_(v,t.width,t.height,a,s,r));const pe=new N1(C,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(ve,De,!1))},this.getSize=function(T){return T.set(ve,De)},this.setSize=function(T,B,j=!0){if(pe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=T,De=B,t.width=Math.floor(T*ge),t.height=Math.floor(B*ge),j===!0&&(t.style.width=T+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ve*ge,De*ge).floor()},this.setDrawingBufferSize=function(T,B,j){ve=T,De=B,ge=j,t.width=Math.floor(T*j),t.height=Math.floor(B*j),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(v===Fn){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(He)},this.setViewport=function(T,B,j,X){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,B,j,X),Ce.viewport(se.copy(He).multiplyScalar(Mt()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,B,j,X){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,B,j,X),Ce.scissor(_e.copy(et).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){Ce.setScissorTest(ht=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,j=!0){let X=0;if(T){let R=!1;if(ee!==null){const k=ee.texture.format;R=m.has(k)}if(R){const k=ee.texture.type,H=g.has(k),ne=F.getClearColor(),ae=F.getClearAlpha(),Me=ne.r,qe=ne.g,st=ne.b;H?(_[0]=Me,_[1]=qe,_[2]=st,_[3]=ae,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=Me,y[1]=qe,y[2]=st,y[3]=ae,z.clearBufferiv(z.COLOR,0,y))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",J,!1),F.dispose(),Re.dispose(),re.dispose(),Ye.dispose(),We.dispose(),D.dispose(),me.dispose(),K.dispose(),we.dispose(),ze.dispose(),he.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",$s),pe.removeEventListener("sessionend",Ge),ui.stop()};function Ne(T){T.preventDefault(),$c("WebGLRenderer: Context Lost."),L=!0}function Qe(){$c("WebGLRenderer: Context Restored."),L=!1;const T=Nt.autoReset,B=Te.enabled,j=Te.autoUpdate,X=Te.needsUpdate,R=Te.type;q(),Nt.autoReset=T,Te.enabled=B,Te.autoUpdate=j,Te.needsUpdate=X,Te.type=R}function J(T){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function yt(T){const B=T.target;B.removeEventListener("dispose",yt),mt(B)}function mt(T){$t(T),We.remove(T)}function $t(T){const B=We.get(T).programs;B!==void 0&&(B.forEach(function(j){he.releaseProgram(j)}),T.isShaderMaterial&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,j,X,R,k){B===null&&(B=ut);const H=R.isMesh&&R.matrixWorld.determinantAffine()<0,ne=aa(T,B,j,X,R);Ce.setMaterial(X,H);let ae=j.index,Me=1;if(X.wireframe===!0){if(ae=K.getWireframeAttribute(j),ae===void 0)return;Me=2}const qe=j.drawRange,st=j.attributes.position;let Oe=qe.start*Me,_t=(qe.start+qe.count)*Me;k!==null&&(Oe=Math.max(Oe,k.start*Me),_t=Math.min(_t,(k.start+k.count)*Me)),ae!==null?(Oe=Math.max(Oe,0),_t=Math.min(_t,ae.count)):st!=null&&(Oe=Math.max(Oe,0),_t=Math.min(_t,st.count));const Vt=_t-Oe;if(Vt<0||Vt===1/0)return;we.setup(R,X,ne,j,ae);let Dt,Lt=ie;if(ae!==null&&(Dt=w.get(ae),Lt=Ae,Lt.setIndex(Dt)),R.isMesh)X.wireframe===!0?(Ce.setLineWidth(X.wireframeLinewidth*Mt()),Lt.setMode(z.LINES)):Lt.setMode(z.TRIANGLES);else if(R.isLine){let un=X.linewidth;un===void 0&&(un=1),Ce.setLineWidth(un*Mt()),R.isLineSegments?Lt.setMode(z.LINES):R.isLineLoop?Lt.setMode(z.LINE_LOOP):Lt.setMode(z.LINE_STRIP)}else R.isPoints?Lt.setMode(z.POINTS):R.isSprite&&Lt.setMode(z.TRIANGLES);if(R.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Lt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const un=R._multiDrawStarts,Fe=R._multiDrawCounts,xn=R._multiDrawCount,Tt=ae?w.get(ae).bytesPerElement:1,qi=We.get(X).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)qi.setValue(z,"_gl_DrawID",dn),Lt.render(un[dn]/Tt,Fe[dn])}else if(R.isInstancedMesh)Lt.renderInstances(Oe,Vt,R.count);else if(j.isInstancedBufferGeometry){const un=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,un);Lt.renderInstances(Oe,Vt,Fe)}else Lt.render(Oe,Vt)};function Br(T,B,j,X){U!==null&&T.isNodeMaterial&&U.setObject(X,T),Ee===!0&&oe.setState(T,j,!1),T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,wi(T,B,X),T.side=ss,T.needsUpdate=!0,wi(T,B,X),T.side=Rn):wi(T,B,X)}this.compile=function(T,B,j=null){j===null&&(j=T),U!==null&&U.renderStart(T,B,j),b=re.get(j),b.init(B),S.push(b),j.traverseVisible(function(R){R.isLight&&R.layers.test(B.layers)&&(b.pushLight(R),R.castShadow&&b.pushShadow(R))}),T!==j&&T.traverseVisible(function(R){R.isLight&&R.layers.test(B.layers)&&(b.pushLight(R),R.castShadow&&b.pushShadow(R))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Ie=this.localClippingEnabled,Ee=oe.init(this.clippingPlanes,Ie),Ee===!0&&oe.setGlobalState(this.clippingPlanes,B),U!==null&&Te.render(b.state.shadowsArray,j,B);const X=new Set;return T.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const k=R.material;if(k)if(Array.isArray(k))for(let H=0;H<k.length;H++){const ne=k[H];Br(ne,j,B,R),X.add(ne)}else Br(k,j,B,R),X.add(k)}),b=S.pop(),U!==null&&U.renderEnd(),X},this.compileAsync=function(T,B,j=null){const X=this.compile(T,B,j);return new Promise(R=>{function k(){if(X.forEach(function(H){const ae=We.get(H).currentProgram;(ae===void 0||ae.isReady())&&X.delete(H)}),X.size===0){R(T);return}setTimeout(k,10)}ot.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let hn=null;function zr(T){hn&&hn(T)}function $s(){ui.stop()}function Ge(){ui.start()}const ui=new hd;ui.setAnimationLoop(zr),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){hn=T,pe.setAnimationLoop(T),T===null?ui.stop():ui.start()},pe.addEventListener("sessionstart",$s),pe.addEventListener("sessionend",Ge),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,B);const j=pe.enabled===!0&&pe.isPresenting===!0,X=A!==null&&(ee===null||j)&&A.begin(C,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,B,ee),b=re.get(T,S.length),b.init(B),b.state.textureUnits=Ye.getTextureUnits(),S.push(b),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?be.setFromArrayCamera(B):ue.setFromProjectionMatrix(Pe,Kn,B.reversedDepth),Ie=this.localClippingEnabled,Ee=oe.init(this.clippingPlanes,Ie),E=Re.get(T,M.length),E.init(),M.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const H=C.xr.getDepthSensingMesh();H!==null&&us(H,B,-1/0,C.sortObjects)}us(T,B,0,C.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Ue,ct),ft=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ft&&F.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&oe.beginShadows();const R=b.state.shadowsArray;if(Te.render(R,T,B),Ee===!0&&oe.endShadows(),(X&&A.hasRenderPass())===!1){const H=E.opaque,ne=E.transmissive;if(b.setupLights(),B.isArrayCamera){const ae=B.cameras;if(ne.length>0)for(let Me=0,qe=ae.length;Me<qe;Me++){const st=ae[Me];Ys(H,ne,T,st)}ft&&F.render(T);for(let Me=0,qe=ae.length;Me<qe;Me++){const st=ae[Me];Hr(E,T,st,st.viewport)}}else ne.length>0&&Ys(H,ne,T,B),ft&&F.render(T),Hr(E,T,B)}ee!==null&&W===0&&(Ye.updateMultisampleRenderTarget(ee),Ye.updateRenderTargetMipmap(ee)),X&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,B),we.resetDefaultState(),Y=-1,te=null,S.pop(),S.length>0?(b=S[S.length-1],Ye.setTextureUnits(b.state.textureUnits),Ee===!0&&oe.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?E=M[M.length-1]:E=null,U!==null&&U.renderEnd()};function us(T,B,j,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const H=B.isArrayCamera?be:ue;if(!T.frustumCulled||T.intersectsFrustum(H)){X&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pe);const ne=me.update(T),ae=T.material;ae.visible&&E.push(T,ne,ae,j,Be.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const H=B.isArrayCamera?be:ue;if(!T.frustumCulled||T.intersectsFrustum(H)){const ne=me.update(T),ae=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Be.copy(ne.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(Pe)),Array.isArray(ae)){const Me=ne.groups;for(let qe=0,st=Me.length;qe<st;qe++){const Oe=Me[qe],_t=ae[Oe.materialIndex];_t&&_t.visible&&E.push(T,ne,_t,j,Be.z,Oe,B)}}else ae.visible&&E.push(T,ne,ae,j,Be.z,null,B)}}}const k=T.children;for(let H=0,ne=k.length;H<ne;H++)us(k[H],B,j,X)}function Hr(T,B,j,X){const{opaque:R,transmissive:k,transparent:H}=T;b.setupLightsView(j),Ee===!0&&oe.setGlobalState(C.clippingPlanes,j),X&&Ce.viewport(se.copy(X)),R.length>0&&ds(R,B,j),k.length>0&&ds(k,B,j),H.length>0&&ds(H,B,j),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Ys(T,B,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const Oe=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new oi(1,1,{generateMipmaps:!0,type:Oe?li:Fn,minFilter:Fi,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const k=b.state.transmissionRenderTarget[X.id],H=X.viewport||se;k.setSize(H.z*C.transmissionResolutionScale,H.w*C.transmissionResolutionScale);const ne=C.getRenderTarget(),ae=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(k),C.getClearColor(V),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),ft&&F.render(j);const qe=C.toneMapping;C.toneMapping=yi;const st=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Ee===!0&&oe.setGlobalState(C.clippingPlanes,X),ds(T,j,X),Ye.updateMultisampleRenderTarget(k),Ye.updateRenderTargetMipmap(k),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let _t=0,Vt=B.length;_t<Vt;_t++){const Dt=B[_t],{object:Lt,geometry:un,material:Fe,group:xn}=Dt;if(Fe.side===Rn&&Lt.layers.test(X.layers)){const Tt=Fe.side;Fe.side=Ln,Fe.needsUpdate=!0,Gr(Lt,j,X,un,Fe,xn),Fe.side=Tt,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ye.updateMultisampleRenderTarget(k),Ye.updateRenderTargetMipmap(k))}C.setRenderTarget(ne,ae,Me),C.setClearColor(V,de),st!==void 0&&(X.viewport=st),C.toneMapping=qe}function ds(T,B,j){const X=B.isScene===!0?B.overrideMaterial:null;for(let R=0,k=T.length;R<k;R++){const H=T[R],{object:ne,geometry:ae,group:Me}=H;let qe=H.material;qe.allowOverride===!0&&X!==null&&(qe=X),ne.layers.test(j.layers)&&Gr(ne,B,j,ae,qe,Me)}}function Gr(T,B,j,X,R,k){U!==null&&R.isNodeMaterial&&U.setObject(T,R),T.onBeforeRender(C,B,j,X,R,k),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),R.onBeforeRender(C,B,j,X,T,k),R.transparent===!0&&R.side===Rn&&R.forceSinglePass===!1?(R.side=Ln,R.needsUpdate=!0,C.renderBufferDirect(j,B,X,R,T,k),R.side=ss,R.needsUpdate=!0,C.renderBufferDirect(j,B,X,R,T,k),R.side=Rn):C.renderBufferDirect(j,B,X,R,T,k),T.onAfterRender(C,B,j,X,R,k)}function Vr(T){let B=0;for(const j of T)j.texture!==null&&B++;return B}function wi(T,B,j){B.isScene!==!0&&(B=ut);const X=We.get(T),R=b.state.lights,k=b.state.shadowsArray,H=R.state.version,ne=he.getParameters(T,R.state,k,B,j,b.state.lightProbeGridArray),ae=he.getProgramCacheKey(ne);let Me=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=D.get(T.envMap||X.environment,qe),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Me===void 0&&(T.addEventListener("dispose",yt),Me=new Map,X.programs=Me,X.programVariants=new Map);let st=Me.get(ae);if(st!==void 0){if(X.currentProgram===st&&X.lightsStateVersion===H)return qr(T,ne),st}else ne.uniforms=he.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,j,ne),T.onBeforeCompile(ne,C),st=he.acquireProgram(ne,ae),Me.set(ae,st),X.uniforms=ne.uniforms;const Oe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=oe.uniform),qr(T,ne),X.needsLights=Ks(T),X.lightsStateVersion=H,X.needsLights&&(Oe.ambientLightColor.value=R.state.ambient,Oe.lightProbe.value=R.state.probe,Oe.sunLights.value=R.state.sun,Oe.sunLightShadows.value=R.state.sunShadow,Oe.directionalLights.value=R.state.directional,Oe.directionalLightShadows.value=R.state.directionalShadow,Oe.spotLights.value=R.state.spot,Oe.spotLightShadows.value=R.state.spotShadow,Oe.rectAreaLights.value=R.state.rectArea,Oe.ltc_1.value=R.state.rectAreaLTC1,Oe.ltc_2.value=R.state.rectAreaLTC2,Oe.pointLights.value=R.state.point,Oe.pointLightShadows.value=R.state.pointShadow,Oe.hemisphereLights.value=R.state.hemi,Oe.sunShadowMatrix.value=R.state.sunShadowMatrix,Oe.sunShadowCascade.value=R.state.sunShadowCascade,Oe.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Oe.spotLightMatrix.value=R.state.spotLightMatrix,Oe.spotLightMap.value=R.state.spotLightMap,Oe.pointShadowMatrix.value=R.state.pointShadowMatrix),X.numLightProbeGrids=Vr(b.state.lightProbeGridArray),X.currentProgram=st,X.uniformsList=null,st}function Wr(T,B,j,X,R){const k=We.get(T),H=k.currentProgram.id+","+X+","+R;let ne=k.programVariants.get(H);return ne===void 0?(ne=wi(T,B,j),k.programVariants.set(H,ne)):(k.currentProgram=ne,k.uniformsList=null,k.outputColorSpace=X,k.toneMapping=R),ne}function Xr(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=No.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function qr(T,B){const j=We.get(T);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function aa(T,B,j,X,R){B.isScene!==!0&&(B=ut),Ye.resetTextureUnits();const k=B.fog,H=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,ne=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:St.workingColorSpace,ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Me=D.get(X.envMap||H,ae),qe=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,st=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!j.morphAttributes.position,_t=!!j.morphAttributes.normal,Vt=!!j.morphAttributes.color;let Dt=yi;X.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Dt=C.toneMapping);const Lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,un=Lt!==void 0?Lt.length:0,Fe=We.get(X),xn=b.state.lights;if(Ee===!0&&(Ie===!0||T!==te)){const Ot=T===te&&X.id===Y;oe.setState(X,T,Ot)}let Tt=!1,qi=!1;X.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==xn.state.version||R.isBatchedMesh&&Fe.batching===!1||!R.isBatchedMesh&&Fe.batching===!0||R.isBatchedMesh&&Fe.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&Fe.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&Fe.instancing===!1||!R.isInstancedMesh&&Fe.instancing===!0||R.isSkinnedMesh&&Fe.skinning===!1||!R.isSkinnedMesh&&Fe.skinning===!0||R.isInstancedMesh&&Fe.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Fe.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Fe.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Fe.instancingMorph===!1&&R.morphTexture!==null||Fe.envMap!==Me||X.fog===!0&&Fe.fog!==k||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==qe||Fe.vertexTangents!==st||Fe.morphTargets!==Oe||Fe.morphNormals!==_t||Fe.morphColors!==Vt||Fe.morphTargetsCount!==un||Fe.numLightProbeGrids!==Vr(b.state.lightProbeGridArray)?Tt=!0:(Fe.outputColorSpace!==ne||Fe.toneMapping!==Dt)&&(qi=!0):(Tt=!0,Fe.__version=X.version);let dn=Fe.currentProgram;(Tt===!0||qi===!0)&&(dn=qi===!0?Wr(X,B,R,ne,Dt):wi(X,B,R),U&&X.isNodeMaterial&&U.onUpdateProgram(X,dn,Fe));let Kr=!1,Ti=!1,$i=!1;const Et=dn.getUniforms(),sn=Fe.uniforms;if(Ce.useProgram(dn.program)&&(Kr=!0,Ti=!0,$i=!0),X.id!==Y&&(Y=X.id,Ti=!0),Kr||te!==T){Ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(z,"projectionMatrix",T.projectionMatrix),Et.setValue(z,"viewMatrix",T.matrixWorldInverse);const en=Et.map.cameraPosition;en!==void 0&&en.setValue(z,tt.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&Et.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,Ti=!0,$i=!0)}if(Fe.needsLights&&(xn.state.sunShadowMap.length>0&&Et.setValue(z,"sunShadowMap",xn.state.sunShadowMap,Ye),xn.state.directionalShadowMap.length>0&&Et.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,Ye),xn.state.spotShadowMap.length>0&&Et.setValue(z,"spotShadowMap",xn.state.spotShadowMap,Ye),xn.state.pointShadowMap.length>0&&Et.setValue(z,"pointShadowMap",xn.state.pointShadowMap,Ye)),R.isSkinnedMesh){Et.setOptional(z,R,"bindMatrix"),Et.setOptional(z,R,"bindMatrixInverse");const Ot=R.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Et.setValue(z,"boneTexture",Ot.boneTexture,Ye))}R.isBatchedMesh&&(Et.setOptional(z,R,"batchingTexture"),Et.setValue(z,"batchingTexture",R._matricesTexture,Ye),Et.setOptional(z,R,"batchingIdTexture"),Et.setValue(z,"batchingIdTexture",R._indirectTexture,Ye),Et.setOptional(z,R,"batchingColorTexture"),R._colorsTexture!==null&&Et.setValue(z,"batchingColorTexture",R._colorsTexture,Ye));const Vn=j.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&le.update(R,j,dn),(Ti||Fe.receiveShadow!==R.receiveShadow)&&(Fe.receiveShadow=R.receiveShadow,Et.setValue(z,"receiveShadow",R.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=B1()),Ti){if(Et.setValue(z,"toneMappingExposure",C.toneMappingExposure),Fe.needsLights&&$r(sn,$i),k&&X.fog===!0&&Se.refreshFogUniforms(sn,k),Se.refreshMaterialUniforms(sn,X,ge,De,b.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Ot=x;let en=0;for(const di of b.state.lightProbeGridArray)di.texture!==null&&(Ot.textures[en]=di.texture,Ot.min[en]=di.boundingBox.min,Ot.max[en]=di.boundingBox.max,Ot.resolution[en]=di.resolution,en++);for(const di in Ot)Ot[di].length=en;sn.probesSH.value=Ot.textures,sn.probesMin.value=Ot.min,sn.probesMax.value=Ot.max,sn.probesResolution.value=Ot.resolution}No.upload(z,Xr(Fe),sn,Ye)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(No.upload(z,Xr(Fe),sn,Ye),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(z,"center",R.center),Et.setValue(z,"modelViewMatrix",R.modelViewMatrix),Et.setValue(z,"normalMatrix",R.normalMatrix),Et.setValue(z,"modelMatrix",R.matrixWorld),X.uniformsGroups!==void 0){const Ot=X.uniformsGroups;for(let en=0,di=Ot.length;en<di;en++){const Pc=Ot[en];ze.update(Pc,dn),ze.bind(Pc,dn)}}return dn}function $r(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Ks(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,B,j){const X=We.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=B,We.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const j=We.get(T);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,j=0){ee=T,$=B,W=j;let X=null,R=!1,k=!1;if(T){const ne=We.get(T);if(ne.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(z.FRAMEBUFFER,ne.__webglFramebuffer),se.copy(T.viewport),_e.copy(T.scissor),Z=T.scissorTest,Ce.viewport(se),Ce.scissor(_e),Ce.setScissorTest(Z),Y=-1;return}else if(ne.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(ne.__hasExternalTextures)Ye.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const qe=T.depthTexture;if(ne.__boundDepthTexture!==qe){if(qe!==null&&We.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}const ae=T.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(k=!0);const Me=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Me[B])?X=Me[B][j]:X=Me[B],R=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?X=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Me)?X=Me[j]:X=Me,se.copy(T.viewport),_e.copy(T.scissor),Z=T.scissorTest}else se.copy(He).multiplyScalar(ge).floor(),_e.copy(et).multiplyScalar(ge).floor(),Z=ht;if(j!==0&&(X=I),Ce.bindFramebuffer(z.FRAMEBUFFER,X)&&Ce.drawBuffers(T,X),Ce.viewport(se),Ce.scissor(_e),Ce.setScissorTest(Z),R){const ne=We.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ne.__webglTexture,j)}else if(k){const ne=B;for(let ae=0;ae<T.textures.length;ae++){const Me=We.get(T.textures[ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ae,Me.__webglTexture,j,ne)}}else if(T!==null&&j!==0){const ne=We.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ne.__webglTexture,j)}Y=-1};function Yr(T){const B=We.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Ct.textureFormatReadable(T.format),B.__typeReadable=Ct.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,j,X,R,k,H,ne=0){if(!(T&&T.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&H!==void 0&&(ae=ae[H],Array.isArray(ae)&&(ae=ae[0])),ae){Ce.bindFramebuffer(z.FRAMEBUFFER,ae);try{const Me=T.textures[ne],qe=Me.format,st=Me.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ne);const Oe=Yr(Me);if(Oe.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&j>=0&&j<=T.height-R&&z.readPixels(B,j,X,R,xe.convert(qe),xe.convert(st),k)}finally{const Me=ee!==null?We.get(ee).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(T,B,j,X,R,k,H,ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&H!==void 0&&(ae=ae[H],Array.isArray(ae)&&(ae=ae[0])),ae)if(B>=0&&B<=T.width-X&&j>=0&&j<=T.height-R){Ce.bindFramebuffer(z.FRAMEBUFFER,ae);const Me=T.textures[ne],qe=Me.format,st=Me.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ne);const Oe=Yr(Me);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,k.byteLength,z.STREAM_READ),z.readPixels(B,j,X,R,xe.convert(qe),xe.convert(st),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Vt=ee!==null?We.get(ee).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,Vt);const Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await p0(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,k),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_t),z.deleteSync(Dt),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,j=0){const X=Math.pow(2,-j),R=Math.floor(T.image.width*X),k=Math.floor(T.image.height*X),H=B!==null?B.x:0,ne=B!==null?B.y:0;Ye.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,H,ne,R,k),Ce.unbindTexture()},this.copyTextureToTexture=function(T,B,j=null,X=null,R=0,k=0){let H,ne,ae,Me,qe,st,Oe,_t,Vt;const Dt=T.isCompressedTexture?T.mipmaps[k]:T.image;if(j!==null)H=j.max.x-j.min.x,ne=j.max.y-j.min.y,ae=j.isBox3?j.max.z-j.min.z:1,Me=j.min.x,qe=j.min.y,st=j.isBox3?j.min.z:0;else{const Et=Math.pow(2,-R);H=Math.floor(Dt.width*Et),ne=Math.floor(Dt.height*Et),T.isDataArrayTexture?ae=Dt.depth:T.isData3DTexture?ae=Math.floor(Dt.depth*Et):ae=1,Me=0,qe=0,st=0}X!==null?(Oe=X.x,_t=X.y,Vt=X.z):(Oe=0,_t=0,Vt=0);const Lt=xe.convert(B.format),un=xe.convert(B.type);let Fe;B.isData3DTexture?(Ye.setTexture3D(B,0),Fe=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Fe=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Fe=z.TEXTURE_2D),Ce.activeTexture(z.TEXTURE0),Ce.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Ce.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ce.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const xn=Ce.getParameter(z.UNPACK_ROW_LENGTH),Tt=Ce.getParameter(z.UNPACK_IMAGE_HEIGHT),qi=Ce.getParameter(z.UNPACK_SKIP_PIXELS),dn=Ce.getParameter(z.UNPACK_SKIP_ROWS),Kr=Ce.getParameter(z.UNPACK_SKIP_IMAGES);Ce.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),Ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),Ce.pixelStorei(z.UNPACK_SKIP_PIXELS,Me),Ce.pixelStorei(z.UNPACK_SKIP_ROWS,qe),Ce.pixelStorei(z.UNPACK_SKIP_IMAGES,st);const Ti=T.isDataArrayTexture||T.isData3DTexture,$i=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Et=We.get(T),sn=We.get(B),Vn=We.get(Et.__renderTarget),Ot=We.get(sn.__renderTarget);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let en=0;en<ae;en++)Ti&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(T).__webglTexture,R,st+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(B).__webglTexture,k,Vt+en)),z.blitFramebuffer(Me,qe,Me+H,qe+ne,Oe,_t,Oe+H,_t+ne,z.DEPTH_BUFFER_BIT,z.NEAREST);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(R!==0||T.isRenderTargetTexture||We.has(T)){const Et=We.get(T),sn=We.get(B);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,P),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Vn=0;Vn<ae;Vn++)Ti?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.__webglTexture,R,st+Vn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,R),$i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,k,Vt+Vn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,k),R!==0?z.blitFramebuffer(Me,qe,Me+H,qe+ne,Oe,_t,Oe+H,_t+ne,z.COLOR_BUFFER_BIT,z.NEAREST):$i?z.copyTexSubImage3D(Fe,k,Oe,_t,Vt+Vn,Me,qe,H,ne):z.copyTexSubImage2D(Fe,k,Oe,_t,Me,qe,H,ne);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $i?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Fe,k,Oe,_t,Vt,H,ne,ae,Lt,un,Dt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,k,Oe,_t,Vt,H,ne,ae,Lt,Dt.data):z.texSubImage3D(Fe,k,Oe,_t,Vt,H,ne,ae,Lt,un,Dt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,k,Oe,_t,H,ne,Lt,un,Dt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,k,Oe,_t,Dt.width,Dt.height,Lt,Dt.data):z.texSubImage2D(z.TEXTURE_2D,k,Oe,_t,H,ne,Lt,un,Dt);Ce.pixelStorei(z.UNPACK_ROW_LENGTH,xn),Ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt),Ce.pixelStorei(z.UNPACK_SKIP_PIXELS,qi),Ce.pixelStorei(z.UNPACK_SKIP_ROWS,dn),Ce.pixelStorei(z.UNPACK_SKIP_IMAGES,Kr),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),Ce.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){$=0,W=0,ee=null,Ce.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}function Xe(i,e=0){return new gn({color:i,flatShading:!0,metalness:e,roughness:.48})}function Q(i,e,t,n=0,s=0,r=0){const o=new it(e,t);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function dt(i,e,t=.014){const n=new td(i.map(([s,r])=>new fe(s,r)));return new gc(n,{depth:e,bevelSize:t,bevelThickness:t,bevelSegments:1}).translate(0,0,-e/2)}function Gt(i,e=16){return new _c(i.map(([t,n])=>new fe(t,n)),e)}function pt(i,e=16,t=0){const n=[],s=[];i.forEach(([o,a,l,c],f)=>{for(let d=0;d<e;d++){const u=d*2*Math.PI/e,h=d%2?1-t:1;n.push(a*Math.sin(u)*h,o,c+l*Math.cos(u)*h);const p=f*e+d,v=f*e+(d+1)%e;f&&s.push(p-e,v-e,p,v-e,v,p)}});const r=new qt;return r.setAttribute("position",new rt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function Wi(i,e,t,...n){return Q(i,new vc(new Ku(n.map(s=>new O(...s))),12,t,6,!1),e)}function ts(i){const e=new Set,t=new Set;i.traverse(n=>{if(n instanceof it){t.add(n.geometry);for(const s of Array.isArray(n.material)?n.material:[n.material])e.add(s)}}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent()}function Yh(i,e,t){const n=new Pt;e.add(n);const s=Xe(15838536,.32),r=Xe(16772546),o=Xe(1843256),a=Xe(13055298),l=new on({color:7733234}),c=$e.smoothstep,f=(y,x,E)=>Math.sin(Math.PI*c(y,x,E)),d=t.scale.x,u=t.position.clone(),h=t.rotation.y,p=y=>t.scale.setScalar(d*Math.max(1e-4,1-y));if(i==="ufo"){const y=Xe(3569543,.36);Q(n,Gt([[0,-.17],[.36,-.17],[.57,-.126],[.91,-.037],[.94,.04],[.65,.16],[.435,.21],[0,.21]],24),y),Q(n,Gt([[.928,-.01],[.956,.008],[.945,.035]],24),s);const x=Xe(6545885);x.transparent=!0,x.opacity=.45,x.depthWrite=!1,Q(n,pt([[.19,.46,.46,0],[.34,.436,.436,0],[.54,.326,.326,0],[.66,.19,.19,0],[.7,0,0,0]]),x);const E=Q(n,pt([[.22,.08,.08,0],[.39,.214,.16,0],[.52,.166,.14,0],[.6,0,0,0]]),Xe(12445797));for(const A of[-1,1])Q(E,new an(.067),o,A*.09,.427,.126).scale.y=1.42;const b=new Pt;n.add(b);for(let A=0;A<16;A++){const C=A*Math.PI/8;Q(b,new an(.045),A%2?l:r,.78*Math.sin(C),.118,.78*Math.cos(C))}const M=Q(e,new Zn(.27,.63,1,16,1,!0),new on({color:5504988,transparent:!0,opacity:.32,depthWrite:!1,side:Rn})),S=[0,1,2].map(()=>Q(e,new In(.44,.015,5,28),l));return{cues:[[0,"orbit"],[.31,"beam"],[.74,"pop"],[.83,"orbit"]],pose:A=>{const C=c(A,0,.26),L=c(A,.78,1),U=c(A,.34,.75);n.position.set(-4*(1-C)+5*L,1.96+.06*Math.sin(A*16)+L,0),n.rotation.z=.26*(1-C)-.32*L,b.rotation.y=A*6,M.visible=A>.26&&A<.79,M.scale.y=n.position.y-.15,M.position.y=M.scale.y/2,S.forEach((I,P)=>{I.visible=M.visible,I.rotation.x=Math.PI/2,I.position.y=(A*3+P/3)%1*1.78}),t.position.y=u.y+U*1.82,t.rotation.y=h+U*11,p(c(A,.51,.735))}}}if(i==="piano"){const y=[[-.95,-.46],[.95,-.46],[.95,.24],[.79,.4],[.39,.47],[.16,.71],[-.11,.94],[-.59,.98],[-.86,.87],[-.95,.65]];for(const[b,M,S]of[[.62,.39,o],[.83,.03,s],[.885,.055,o]]){const A=Q(n,dt(y,M,.019),S,0,b,0);A.rotation.x=-Math.PI/2}for(const b of[-1,1])for(const M of[-.36,.51])Q(n,Gt([[.055,.046],[.057,.154],[.077,.29],[.105,.413]],8),o,b*.78,0,M),Q(n,new an(.07),s,b*.78,.068,M);Q(n,dt([[-.95,0],[.95,0],[.95,.107],[-.95,.107]],.39),o,0,.41,.62);const x=[];for(let b=0;b<21;b++)x.push(Q(n,new Zt(.081,.068,.36),r,(b-10)*.087,.56,.655)),[2,6].includes(b%7)||Q(n,new Zt(.048,.06,.22),o,(b-9.5)*.087,.62,.57);const E=[-1,0,1].map(b=>{const M=Q(e,dt([[0,0],[.1,.04],[.116,.36],[.24,.29],[.25,.36],[.081,.455],[.073,.125],[-.041,.124],[-.1,.055],[-.074,-.005]],.024,.008),s);return M.rotation.z=-b*.27,M});return{cues:[[.03,"fall"],[.385,"chord"],[.55,"bonk"],[.77,"sigh"]],pose:b=>{const M=Math.min(1,b/.39),S=c(b,.31,.39);n.position.y=4.8*(1-M*M)+.29*f(b,.39,.55)+.064*f(b,.55,.63),n.rotation.z=.125*(1-M),n.rotation.y=-.23,t.scale.y=d*(1-.98*S),t.visible=b<.39,x.forEach((A,C)=>A.position.y=.56+.085*f(b,.39+C*.008,.58+C*.008)),E.forEach((A,C)=>{const L=c(b,.39+C*.044,.86+C*.044);A.position.set((C-1)*.52,.92+L*1.27,0),A.scale.setScalar(Math.sin(Math.PI*L))}),n.scale.setScalar(1-c(b,.81,1))}}}if(i==="balloon"){const x=pt([[1.24,.17,.17,0],[1.45,.32,.32,0],[1.92,.68,.68,0],[2.28,.78,.78,0],[2.6,.69,.69,0],[2.84,.49,.49,0],[2.97,.25,.25,0],[3,0,0,0]],32,.065);for(let b=0;b<x.index.count;b+=6)x.addGroup(b,6,Math.floor(b/12)%2);n.add(new it(x,[a,r])),Q(n,Gt([[0,0],[.314,0],[.38,.29],[.39,.33],[.342,.34],[.32,.19]],12),Xe(11952943));for(const b of[.08,.17,.26,.34])Q(n,Gt([[.32+b*.2,b],[.327+b*.2,b+.024]],12),s);for(const b of[-1,1])for(const M of[-1,1])Wi(n,s,.013,[.255*b,.319,.255*M],[.259*b,.99,.259*M],[.445*b,1.92,.445*M]);Q(n,Gt([[.19,1.22],[.2,1.28],[.188,1.32]]),s);const E=Q(n,pt([[1.03,0,0,0],[1.15,.082,.082,0],[1.27,0,0,0]],8),new on({color:16751138}));return{cues:[[.03,"throne"],[.33,"step"],[.45,"flap"],[.69,"whistle"]],pose:b=>{const M=c(b,0,.24),S=c(b,.41,1);n.scale.setScalar(M),n.position.set(.66*Math.sin(S*3),S*4,0),E.visible=Math.sin(58*b)>.01,n.localToWorld(t.position.set(0,.16,0)),t.parent?.worldToLocal(t.position),t.scale.setScalar(d*(1-.38*M)),t.rotation.z=.1*Math.sin(b*21)}}}if(i==="whale"){const y=Xe(2389914),x=Xe(1655906),E=Q(n,pt([[-1.42,.09,.105,0],[-1.18,.13,.177,-.06],[-.65,.32,.35,-.1],[0,.49,.5,0],[.47,.492,.53,0],[.79,.402,.435,.047],[.95,.275,.264,.063],[1,.01,.01,.081]],18),y),b=Q(E,dt([[-.65,-1.63],[-.55,-1.36],[-.34,-1.19],[0,-1.26],[.34,-1.19],[.55,-1.36],[.65,-1.63],[.34,-1.47],[0,-1.484],[-.34,-1.47]],.075),x);for(const S of[-1,1]){const A=Q(E,dt([[0,0],[.4,-.07],[.68,-.46],[.28,-.34]],.048),x,S*.29,0,.18);A.scale.x=S,Q(E,new an(.081),r,S*.39,.51,.28),Q(E,new an(.048),o,S*.422,.54,.32)}Wi(E,r,.031,[-.39,.62,.258],[0,.72,.462],[.39,.62,.258]);const M=Array.from({length:20},(S,A)=>Q(e,new Ut(.064+A%4*.019),A%2?l:r));return{cues:[[.12,"splash"],[.38,"cry"],[.54,"pop"],[.78,"splash"]],pose:S=>{const A=c(S,.09,.91);n.position.set((A-.5)*4,3.8*Math.sin(A*Math.PI)-2.46,0),n.rotation.z=-Math.PI*A,b.rotation.y=.54*Math.sin(S*24),t.position.y=u.y+.832*f(S,.18,.57),p(c(S,.37,.48)),M.forEach((C,L)=>{const U=c(S,.07+L%6*.035,.74+L%4*.07),I=L*2.39;C.position.set(Math.sin(I)*U*1.82,Math.sin(U*Math.PI)*(.67+L%5*.25),Math.cos(I)*U*1.13),C.scale.setScalar(Math.sin(Math.PI*U))})}}}const v=Xe(5579882);Q(n,Gt([[0,0],[.36,0],[.386,.05],[.323,.54],[.58,.565],[.59,.608],[.27,.618],[.279,.16],[0,.156]]),v),Q(n,Gt([[.352,.381],[.337,.505]]),a),Q(n,new Ut(.093),s,0,.446,.338);const m=new Pt;n.add(m),Q(m,pt([[0,.13,.15,0],[.17,.23,.213,0],[.33,.205,.18,0],[.402,.11,.08,0],[.43,0,0,0]],14),r);const g=[-1,1].map(y=>{const x=Q(m,pt([[0,.047,.05,0],[.26,.084,.055,0],[.425,.058,.043,0],[.49,0,0,0]],10),r,.087*y,.34);return Q(x,pt([[.06,0,0,0],[.24,.047,.022,0],[.414,0,0,0]],8),a,0,0,.041),Q(m,new an(.04),o,.093*y,.245,.178),x});Q(m,new Ut(.038),a,0,.155,.209);const _=Array.from({length:12},()=>Q(e,dt([[0,.15],[.027,.023],[.1,0],[.027,-.02],[0,-.15],[-.026,-.02],[-.1,0],[-.026,.023]],.01,.003),s));return{cues:[[.12,"orbit"],[.39,"pop"],[.56,"chime"],[.84,"step"]],pose:y=>{const x=c(y,.49,.68);n.scale.setScalar(c(y,0,.19)*(1-c(y,.88,1))),p(c(y,.22,.426)),m.position.y=.66*x+.08*f(y,.64,.78),m.scale.setScalar(x),g.forEach((E,b)=>E.rotation.z=(b?1:-1)*(.26+.19*Math.sin(y*43))),_.forEach((E,b)=>{const M=c(y,.37,.81),S=b*2.4;E.position.set(Math.cos(S)*M*1.5,.57+Math.sin(S)*M+M,.35),E.rotation.z=S+M*2,E.scale.setScalar(Math.sin(Math.PI*M))})}}}const Eo={...jo,disbelief:N("Queen • Seriously?"),court:N("Court • King behind bars"),throne:N("Throne • Air taxi"),emotions:N("Expressions • Seven moods"),move:N("Pawn • First step"),jump:N("Knight • The leap")};function H1(i,e,t){const n=document.getElementById("menu"),s=document.querySelector(".shell"),r=document.createElement("aside");r.className="panel cinema hidden",r.innerHTML=`
    <header class="panel-heading">
      <h2>${vt("film")}<span id="cinema-title">${N("Cinema")}</span></h2>
      <button hidden class="tool" id="copy-clip" title="${N("Copy clip link")}" aria-label="${N("Copy clip link")}">${vt("link")}</button>
      <button class="tool" data-snapshot title="${N("Save frame as PNG")}" aria-label="${N("Save frame as PNG")}">${vt("camera")}</button>
      <button class="tool" aria-label="${N("Sound")}" title="${N("Sound")}" id="film-audio"></button>
    </header>
    <div class="reel" id="clip-tools" hidden>
      <label>${N("Moment")}<select id="clip" aria-label="${N("Moment")}"></select></label>
      <label>${N("Video format")}<select id="format">${Object.keys(Hc).map(Z=>`<option>${Z}</option>`).join("")}</select></label>
    </div>
    <div class="reel" id="studio-tools">
      <label>${N("Scene")}<select id="show">${Object.entries(Eo).map(([Z,V])=>`<option value="${Z}">${V}</option>`).join("")}</select></label>
      <label>${N("Color")}<select id="cast"><option value="w">${N("White")}</option><option value="b">${N("Black")}</option></select></label>
      <label>${N("Captured piece")}<select id="role"><option value="q">${N("Queen")}</option><option value="n">${N("Knight")}</option><option value="p">${N("Pawn")}</option><option value="r">${N("Rook")}</option><option value="b">${N("Bishop")}</option></select></label>
    </div>
    <div class="film-actions">
      <button class="primary" id="watch">${vt("play")}${N("Watch")}</button>
      <button id="record">${vt("record")}${N("Record")}</button>
    </div>
    <div class="film-note" role="status"></div>
    <a hidden id="download">${N("Save video")}</a>
    <button hidden id="share-video">${vt("send")}${N("Share video")}</button>
    <button hidden id="telegram-clip">${vt("send")}${N("Share in Telegram")}</button>
    <button hidden id="last-reel">${vt("film")}${N("Last game highlights")}</button>
    <button id="leave">${vt("back")}${N("Back to menu")}</button>`,s.append(r);const o=Z=>r.querySelector("#"+Z),a=o("show"),l=o("cast"),c=o("role"),f=new URLSearchParams(location.search).get("episode");f&&Object.hasOwn(Eo,f)&&(a.value=f);const d=new Option(N("King"),"k");c.add(d);const u=o("watch"),h=o("record"),p=r.querySelector(".film-note"),v=o("download"),m=typeof VideoEncoder<"u"||typeof MediaRecorder<"u"&&typeof i.canvas.captureStream=="function",g=o("clip"),_=o("format"),y=o("share-video"),x=o("last-reel");let E,b,M;const S=()=>E?.clips[g.selectedIndex];function A(Z){const V=Z.kind==="move"?Z.move.promotion?N("Promote pawn"):Z.move.san.includes("+")?N("Check."):N("Move"):Eo[Z.kind];return tl(Z)+" · "+V}function C(){v.href&&URL.revokeObjectURL(v.href),M=void 0,v.removeAttribute("href"),v.hidden=y.hidden=!0,p.textContent=""}const L=o("telegram-clip");L.onclick=()=>{const Z=S();Z&&E&&Mf(Uc(E,Z),tl(Z))};const U=o("copy-clip");U.onclick=async()=>{const Z=S();if(!Z||!E)return;const V=new URL(location.origin);V.pathname=location.pathname,V.hash="clip="+Uc(E,Z);try{await navigator.clipboard.writeText(V.href),p.textContent=N("Link copied")}catch{window.prompt(N("Copy clip link"),V.href)}},y.onclick=async()=>{if(M)try{await navigator.share({files:[M]})}catch(Z){Z instanceof DOMException&&Z.name==="AbortError"||(p.textContent=N("Download the video to share it."))}};const I=o("film-audio");let P=!1,G=!1;const $=o("leave"),W=()=>[a.value,l.value,c.value];function ee(){d.hidden=d.disabled=a.value!=="emotions",d.hidden&&c.value==="k"&&(c.value="q");const Z=["pistol","court","throne"].includes(a.value),V=!(a.value in jo)&&a.value!=="emotions";c.parentElement.firstChild.textContent=a.value==="emotions"?N("Character"):N("Captured piece"),Z&&(l.value=["throne","pistol"].includes(a.value)?"b":"w"),l.disabled=Z||P,c.disabled=V||P,c.parentElement.hidden=V,l.parentElement.hidden=Z,I.innerHTML=nl(e.enabled),I.setAttribute("aria-pressed",String(e.enabled)),h.disabled=!m||P,m||(p.textContent=N("This browser only supports playback."))}function Y(){C(),ee(),u.innerHTML=vt("play")+N("Watch"),te()}function te(){const Z=S();if(Z&&E){i.setFilmSize(Hc[_.value]),i.setPlayerColor(E.color),i.setTheme(E.theme),i.replay(Z,!1);return}i.setPlayerColor(l.value),i.preview(...W(),!1)}async function se(Z){if(P)return;P=!0,G=!1;const V=r.querySelectorAll("button,select");V.forEach(ge=>ge.disabled=Z||!ge.hasAttribute("data-snapshot"));const de=$.innerHTML;$.disabled=!1,$.textContent=N(Z?"Cancel":"Stop");const ve=S(),De=()=>ve?i.replay(ve):i.preview(...W());Z&&C(),i.canvas.style.pointerEvents="none";try{if(e.unlock(),p.textContent=N(Z?"Recording…":"Playing…"),r.classList.toggle("recording",Z),Z){const{exportFilm:ge}=await Pf(async()=>{const{exportFilm:et}=await import("./Export-B4SdGZ6N.js");return{exportFilm:et}},[],import.meta.url),Ue=ve?await Lf(i.canvas,ve):void 0;if(i.onFrame=Ue?.composite,G)return;const ct=await ge({scene:i,audio:e,play:De,canvas:Ue?.output??i.canvas,status:et=>{p.textContent=et},stopped:()=>G});if(G)return;if(!ct){p.textContent=N("The browser returned no video.");return}v.href&&URL.revokeObjectURL(v.href);const He=ct.type.includes("mp4")?"mp4":"webm";v.href=URL.createObjectURL(ct),v.download="funny-chess-"+(ve?ve.move.lan+"-"+ve.kind:a.value)+"-"+Date.now()+"."+He,M=new File([ct],v.download,{type:ct.type.split(";")[0]});try{y.hidden=!navigator.canShare?.({files:[M]})}catch{y.hidden=!0}v.textContent=N("Download")+" "+He.toUpperCase()+" · "+(ct.size/1048576).toFixed(1)+" "+N("MB"),v.hidden=!1,p.textContent=N("Recording ready.")+" "+(ve?A(ve):Eo[a.value])}else await De(),p.textContent=N("Playback finished.");u.innerHTML=vt("repeat")+N("Replay")}catch{p.textContent=N(Z?"Recording failed. Try Chromium.":"Could not play this scene.")}finally{i.onFrame=void 0,i.canvas.style.pointerEvents="",P=!1,r.classList.remove("recording"),i.setCinemaStop(!1),$.innerHTML=de,G&&(p.textContent="",u.innerHTML=vt("play")+N("Watch"),te()),i.invalidate(),V.forEach(ge=>ge.disabled=!1),ee()}}for(const Z of[a,l,c,g,_])Z.onchange=Y;u.onclick=()=>{se(!1)},h.onclick=()=>{se(!0)},I.onclick=()=>{document.getElementById("sound").click(),ee()};function _e(Z,V){E=Z,b=V,i.cinema=!0,n.classList.add("hidden"),s.classList.add("screening"),r.classList.remove("hidden"),r.classList.toggle("highlights",!!Z),U.hidden=!Z,L.hidden=!Z||!Ei,o("studio-tools").hidden=!!Z,o("clip-tools").hidden=!Z,o("cinema-title").textContent=N(Z?"Highlights":"Cinema"),$.innerHTML=vt("back")+N(V?"Back to result":Z?"Cinema":"Back to menu"),g.replaceChildren(),Z?.clips.forEach((ve,De)=>g.add(new Option((De===0?"★ ":"")+A(ve),String(De))));const de=Z?void 0:ff();x.hidden=!de,x.onclick=()=>_e(de),Z&&(_.value=innerHeight>innerWidth?"9:16":"16:9"),Y(),(Z?g:a).focus()}return $.onclick=()=>{if(P){G=!0,$.disabled=!0,i.setCinemaStop(!0);return}if(C(),i.setFilmSize(),E&&!b){const V=new URL(location.href);V.hash.startsWith("#clip=")&&(V.hash=""),V.searchParams.get("tgWebAppStartParam")?.startsWith("clip_")&&(V.searchParams.delete("tgWebAppStartParam"),V.searchParams.set("tg","1")),V.href!==location.href&&history.replaceState(history.state,"",V),t(),_e();return}const Z=b;if(E=void 0,b=void 0,i.cinema=!1,r.classList.add("hidden"),s.classList.remove("screening"),t(),Z){Z();return}n.classList.remove("hidden"),document.getElementById("cinema").focus()},document.getElementById("cinema").onclick=()=>_e(),(Z,V)=>{_e(Z,V),V&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&se(!1)}}const qs={shield:2220,slap:2810,whistle:2930,charge:2490,gallop:2860,judgement:3920},Kh={shield:.774,slap:.844};function G1(i,e,t){const n=i.moves.length%2?"b":"w",s=i.start!==null&&e===n?Math.max(0,t-i.start):0;return Math.max(0,i.clock[e]-s)}const ar="quiet-peak-seat:",wo=ar+"recent",Yl=i=>location.origin+location.pathname+"?room="+i+(Ei?"&tg=1":""),$a=i=>Ei?mu(i):Yl(i),V1={4001:N("This game is open in another tab."),4003:N("Both seats are taken."),4004:N("This room is missing or has expired.")};class W1{constructor(e,t,n,s){this.update=e,this.render=t,this.notify=n,this.catchUp=s;const r=document.getElementById("resume-room");try{const g=localStorage.getItem(wo);g&&localStorage.getItem(ar+g)&&(r.hidden=!1,r.onclick=()=>location.assign(Yl(g)))}catch{}const o=document.getElementById("lobby"),a=document.getElementById("lobby-title"),l=document.getElementById("lobby-note"),c=document.querySelector("#invite"),f=document.getElementById("join-room"),d=document.getElementById("copy-invite"),u=document.getElementById("share-telegram");u.onclick=()=>xf(this.id);const h=(g,_)=>{o.classList.remove("hidden"),a.textContent=g,l.textContent=_,f.hidden=d.hidden=c.hidden=u.hidden=!0};this.error=g=>h(N("Room unavailable"),g),this.wait=()=>{h(N("Invite a friend"),N("Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.")),c.hidden=d.hidden=!1,c.value=$a(this.id),u.hidden=!Ei&&location.hostname!=="funny-chess.pp.ua"};const p=()=>{this.active=!0,localStorage.setItem(ar+this.id,this.key),history.replaceState(null,"",Yl(this.id)),document.getElementById("menu").classList.add("hidden"),h(N("Connecting…"),N("Waiting for the server.")),this.connect()};document.getElementById("create-room").onclick=async()=>{h(N("Creating room…"),N("Preparing your invite link."));try{const g=document.querySelector("#color").value,_=g==="random"?Math.random()<.5?"w":"b":g;this.key=crypto.randomUUID();const y=document.querySelector("#minutes").value,x=await fetch("/api/rooms",{method:"POST",headers:{"X-Color":_,"X-Minutes":y,"X-Seat":this.key},signal:AbortSignal.timeout(12e3)});if(x.status===429){this.error(N("Too many rooms. Try again in a minute."));return}if(!x.ok)throw Error();this.id=(await x.json()).id,p()}catch{this.error(N("Could not create a room. Check your connection and allow browser storage."))}},document.getElementById("leave-room").onclick=()=>this.leave();const v=async()=>{try{await navigator.clipboard.writeText($a(this.id)),o.classList.contains("hidden")?this.notify(N("Link copied")):l.textContent=N("Copied! Send the link to your friend and keep this tab open.")}catch{c.hidden||o.classList.contains("hidden")?window.prompt(N("Room link"),$a(this.id)):(c.select(),l.textContent=N("Copy the selected link."))}};d.onclick=v,document.getElementById("room-link").onclick=v;const m=vr;if(m){if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(m)){this.error(N("Check the room link."));return}this.id=m;try{const g=localStorage.getItem(ar+m);g?(this.key=g,p()):(h(N("You’re invited"),N("Your seat will be saved in this browser. No sign-up required.")),f.hidden=!1,f.onclick=()=>{try{this.key=crypto.randomUUID(),p()}catch{this.error(N("Allow browser storage."))}})}catch{this.error(N("Allow browser storage."))}}}update;render;notify;catchUp;socket;ping;lastSeen=0;retries=0;id="";key="";syncedAt=0;active=!1;online=!1;state;error;wait;queue=Promise.resolve();connect(){const e=new URL("/api/rooms/"+this.id,location.origin);e.protocol=location.protocol==="https:"?"wss:":"ws:";const t=this.socket=new WebSocket(e,this.key);this.lastSeen=Date.now();const n=()=>{this.online=!1,this.render(),t.close()};window.addEventListener("offline",n),this.ping=window.setInterval(()=>{Date.now()-this.lastSeen>45e3?t.close():t.readyState===WebSocket.OPEN&&t.send("ping")},2e4),t.onmessage=s=>{if(this.lastSeen=Date.now(),s.data==="pong")return;if(s.data==="invalid"){this.notify(N("Move rejected. Updating position…")),t.close();return}this.retries=0;const r=JSON.parse(s.data);this.state&&(r.moves.length>this.state.moves.length||r.end)&&this.catchUp();const o=performance.now();this.queue=this.queue.then(async()=>{if(!(this.socket!==t||t.readyState!==WebSocket.OPEN)){this.online=!0,this.state=r,this.syncedAt=o;try{localStorage.setItem(wo,this.id)}catch{}r.ready?document.getElementById("lobby").classList.add("hidden"):this.wait(),await this.update(r)}}).catch(()=>this.error(N("Could not restore the position. Reload the page.")))},t.onclose=s=>{if(window.removeEventListener("offline",n),clearInterval(this.ping),s.code===4004||s.code===4003)try{localStorage.getItem(wo)===this.id&&localStorage.removeItem(wo),localStorage.removeItem(ar+this.id)}catch{}this.online=!1,this.render(),!document.getElementById("lobby").classList.contains("hidden")&&!this.state?.ready&&this.error(N("Restoring connection…"));const r=V1[s.code];if(r){this.error(r);return}if(!this.state&&this.retries>=3){this.error(N("Server unavailable. Try reloading the page."));return}window.setTimeout(()=>this.connect(),Math.min(8e3,700*2**this.retries++))}}left(e){const t=this.state;return t?G1(t,e,t.now+performance.now()-this.syncedAt):0}send(e,t){return!this.online||!this.state?.ready||this.socket?.readyState!==WebSocket.OPEN?!1:(this.socket.send(JSON.stringify({round:this.state.round,ply:this.state.moves.length,uci:e,action:t})),!0)}leave(){location.replace(location.pathname+(Ei?"?tg=1":""))}}const As="quiet-peak-game-v1";class ls{localPair=!1;notes={};chess=new ri;playerColor="w";difficulty="student";phase="human";theme="sunset";newGame(e,t,n=!1){this.localPair=n,this.notes={},this.chess.reset(),this.playerColor=e,this.difficulty=t,this.phase=this.isHumanTurn()?"human":"engine",this.save()}isHumanTurn(){return this.localPair||this.chess.turn()===this.playerColor}legalMoves(e){return this.chess.moves(e?{square:e,verbose:!0}:{verbose:!0})}move(e,t,n){try{return this.chess.move({from:e,to:t,promotion:n})}catch{return null}}moveUci(e){return this.move(e.slice(0,2),e.slice(2,4),e[4])}needsPromotion(e,t){return this.legalMoves(e).some(n=>n.to===t&&!!n.promotion)}undoDecision(){const e=this.chess.history({verbose:!0});if(!e.length)return 0;if(this.localPair)return delete this.notes[e.length],this.chess.undo(),this.phase="human",this.save(),1;let t=0;e.at(-1)?.color!==this.playerColor&&(this.chess.undo(),t+=1),this.chess.history({verbose:!0}).at(-1)?.color===this.playerColor&&(this.chess.undo(),t+=1);for(let r=0;r<t;r++)delete this.notes[e.length-r];return this.phase=this.isHumanTurn()?"human":"engine",this.save(),t}result(){return this.chess.isCheckmate()?{title:this.chess.turn()!==this.playerColor?"Перемога":"Поразка",reason:"Мат"}:this.chess.isStalemate()?{title:"Нічия",reason:"Пат"}:this.chess.isInsufficientMaterial()?{title:"Нічия",reason:"Недостатньо матеріалу"}:this.chess.isThreefoldRepetition()?{title:"Нічия",reason:"Триразове повторення позиції"}:this.chess.isDrawByFiftyMoves()?{title:"Нічия",reason:"Правило 50 ходів"}:null}save(){const e={version:1,playerColor:this.playerColor,difficulty:this.difficulty,notes:this.notes,moves:this.chess.history({verbose:!0}).map(t=>`${t.from}${t.to}${t.promotion??""}`),theme:this.theme};try{localStorage.setItem(this.localPair?As+"-pair":As,JSON.stringify(e))}catch{}}static hasSave(e=!1){try{return!!localStorage.getItem(e?As+"-pair":As)}catch{return!1}}load(e=!1){try{const t=JSON.parse(localStorage.getItem(e?As+"-pair":As)??"");if(t.version!==1||!Array.isArray(t.moves))return!1;this.chess.reset(),this.notes={};for(const[n,s]of t.moves.entries()){const r=this.moveUci(s);if(!r)throw new Error("invalid saved move");t.notes?.[n+1]&&(this.notes[n+1]=Zl(r,t.notes[n+1]))}return this.localPair=e,this.playerColor=t.playerColor,this.difficulty=t.difficulty,this.theme=t.theme??"sunset",this.phase=this.result()?"finished":this.isHumanTurn()?"human":"engine",!0}catch{return!1}}}function X1(i){const e='700 62px "Inter Variable", sans-serif',t=document.fonts.load(e,"ABCDEFGH12345678");for(let n=0;n<4;n++){const s=document.createElement("canvas");s.width=2048,s.height=128;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,128);for(const[u,h]of[[0,"#3b1b16"],[.11,"#aa6541"],[.42,"#79422a"],[.8,"#5d301e"],[1,"#371d17"]])o.addColorStop(u,h);r.fillStyle=o,r.fillRect(0,0,2048,128);for(let u=0;u<100;u++){r.strokeStyle=u%3?"#3a160d48":"#f4af6c33",r.lineWidth=.6+1.3*(u%5)/5,r.beginPath();for(let h=0;h<=2048;h+=4){const p=u*1.35+6*Math.sin(h*.006+n+u*.024)+2*Math.cos(h*.018+u*.07);r.lineTo(h,p)}r.stroke()}const a=new qu(s);a.colorSpace=yn,a.anisotropy=4;const l=()=>{r.font=e,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#ffe2a2";const u=["ABCDEFGH","12345678","HGFEDCBA","87654321"][n];for(let h=0;h<8;h++)r.fillText(u[h],1024+(h-3.5)*2048/9.25,65);a.needsUpdate=!0};t.then(l,l);const c=new qt;c.setAttribute("position",new rt([-4.18,0,4.18,4.18,0,4.18,4.625,0,4.625,-4.625,0,4.625],3)),c.setAttribute("uv",new rt([.048,1,.952,1,1,0,0,0],2)),c.setIndex([0,2,1,0,3,2]),c.computeVertexNormals();const f=Q(i,c,new gn({map:a,roughness:.55}),0,-.008);f.rotation.y=n*Math.PI/2;const d=Q(i,dt([[-4.62,-.09],[4.62,-.09],[4.62,-.028],[4.57,0],[-4.57,0],[-4.62,-.028]],.04,.008),Xe(10049588));d.rotation.y=n*Math.PI/2,d.translateZ(4.62),d.position.y=-.018}}function q1(i,e,t){const n=(I,P=0)=>new gn({color:I,metalness:P,roughness:.48}),s=n(8406576),r=n(4728617),o=n(16760661,.28),a=n(5466494,.26),l=n(1186089),c=n(10039107),f=(I,P,G,$)=>{const W=new Pt;return W.position.set(P,G,$),I.add(W),W};function d(I,P,G,$,W,ee){const Y=new it(P,G);return Y.position.set($,W,ee),Y.castShadow=Y.receiveShadow=!0,I.add(Y),Y}const u=(I,P,G,$,W,ee,Y,te)=>d(I,new Zt(ee,Y,te),P,G,$,W),h=f(i,0,.37,0);u(h,r,0,-.14,0,4.9,.21,3.8),u(h,o,0,-.06,0,4.94,.035,3.84),u(h,s,0,-.02,0,4.98,.04,3.88),u(h,c,1,.008,.23,1.96,.016,3.28);for(const I of[.09,1.91])u(h,o,I,.019,.23,.028,.008,3.28);const p=f(h,-1.13,0,-.57);u(p,r,0,.36,0,1.94,.72,1.2),u(p,s,0,.37,.605,1.68,.46,.045),u(p,o,0,.7,0,2.06,.044,1.27),u(p,s,0,.77,0,2.1,.1,1.3);for(const I of[-.9,.9])u(p,o,I,.36,.61,.038,.64,.04);d(p,new Ut(.2),o,0,.37,.66).scale.z=.45,e.position.set(-.34,.82,-.08),e.rotation.y=.48,p.add(e);const v=d(p,new Zn(.24,.26,.09,12),r,.58,.865,.32);v.receiveShadow=!0;const m=f(p,-.1,1.115,.32);d(m,new an(.106),n(16772297),0,0,0),u(m,s,.33,0,0,.68,.078,.082),d(m,new Zn(.14,.14,.41,10),r,.68,0,0);for(const I of[-.13,.13])d(m,new Zn(.146,.146,.043,10),o,.68,I,0);const g=f(h,1,.016,.27);g.add(t);const _=f(t,0,.735,.155),y=new on({color:16774362}),x=[-1,1].map(I=>(d(_,new bn(.081,12,8),y,.082*I,0,0),d(_,new bn(.038,8,6),l,.082*I,0,.064))),E=new ea(16766618,3.2,3.5);E.position.set(-.38,1.56,1.45),g.add(E);const b=f(g,0,6.6,0);b.name="cage";for(const I of[-.75,.75]){for(const P of[-.75,.75]){u(b,a,I,.93,P,.087,1.86,.087);for(const G of[.12,1.76])u(b,o,I,G,P,.112,.12,.112)}for(const P of[.055,1.84])u(b,a,I,P,0,.11,.11,1.5),u(b,a,0,P,I,1.6,.11,.11);for(const P of[-.45,-.15,.15,.45])u(b,a,I,.93,P,.048,1.8,.048)}for(const I of[-.45,-.15,.15,.45])u(b,a,I,.93,-.75,.046,1.8,.046),u(b,a,I,1.84,0,.046,.054,1.5);const M=f(b,-.717,0,.81);M.name="gate";for(const I of[0,.28,.52,.92,1.17,1.43])u(M,a,I,.94,0,.046,1.65,.05);for(const I of[.15,1.74])u(M,a,.715,I,0,1.48,.078,.085);for(const I of[.32,1.53])d(M,new Zn(.064,.064,.19,8),o,0,I,0);const S=f(b,.66,.82,.92);S.name="lock";const A=d(S,new In(.098,.028,6,14),a,0,.115,0);u(S,o,0,0,0,.33,.28,.14),u(S,l,0,-.015,.075,.04,.092,.012),d(S,new bn(.044,8,6),l,0,.026,.076);const C=Array.from({length:16},(I,P)=>d(g,new Ut(.062),P%2?o:y,0,0,0)),L=$e.smoothstep,U=(I,P,G)=>Math.sin(Math.PI*L(I,P,G));return I=>{m.rotation.z=.18+.88*L(I,.01,.15)-1.06*L(I,.15,.22)+.19*U(I,.22,.29),e.rotation.z=-.12*U(I,.14,.27);const P=$e.clamp((I-.285)/.165,0,1),G=.148*U(I,.45,.515)+.042*U(I,.515,.55);b.visible=I>.285,b.position.y=6.6*(1-P*P)+G;const $=L(I,.54,.675),W=L(I,.675,.73);t.position.z=.345*$-.435*W+.09*L(I,.76,.84),t.position.y=.095*U(I,.22,.32)+.064*U(I,.56,.67)+.085*U(I,.685,.8),t.rotation.y=-.88+.9*L(I,.19,.33)+.22*U(I,.49,.59),t.rotation.x=-.19*U(I,.24,.45)+.18*U(I,.54,.68)-.28*U(I,.68,.8)+.24*L(I,.84,.96),t.rotation.z=.12*U(I,.45,.5)-.095*U(I,.5,.56),_.scale.y=1+.38*U(I,.28,.45)-.94*U(I,.435,.5)-.9*U(I,.705,.766)-.37*L(I,.86,.96),_.rotation.x=-t.rotation.x-.17;for(const ee of x)ee.position.y=.04*U(I,.24,.46)-.012*L(I,.8,.93),ee.position.x=Math.sign(ee.position.x)*.082+.032*U(I,.74,.92);M.rotation.y=-1.78*(1-L(I,.635,.72))-.085*U(I,.72,.765),S.visible=I>=.755,S.position.y=.82+.48*(1-L(I,.755,.825)),S.scale.setScalar(L(I,.755,.81)+.13*U(I,.81,.86)),A.position.y=.115+.1*(1-L(I,.82,.85)),S.rotation.z=.18*U(I,.85,.89)-.07*U(I,.89,.93),C.forEach((ee,Y)=>{const te=L(I,.45,.59),se=Y*Math.PI/8,_e=.78/Math.max(Math.abs(Math.cos(se)),Math.abs(Math.sin(se)))+.49*te;ee.position.set(Math.cos(se)*_e,.06+(.23+.09*(Y%3))*Math.sin(te*Math.PI),Math.sin(se)*_e),ee.scale.setScalar(Math.sin(Math.PI*te)),ee.visible=te>0&&te<1})}}function Zh(i){const e=new Pt,t=new Pt;e.add(t);const n=1518416,s=3440081,r=16760907,o=15970432,a=1120293;function l(h,p,v,m,g,_){const y=new it(p,new gn({color:v,flatShading:!0}));return y.position.set(m,g,_),y.castShadow=!0,h.add(y),y}function c(h,p,v,m,g,_,y,x){return l(h,new Zt(v,m,g),p,_,y,x)}l(t,new Zn(.195,.17,.36,8),s,0,.49,0),l(t,new Zn(.182,.18,.07,8),a,0,.36,0),c(t,r,.085,.05,.03,0,.36,.176),c(t,n,.052,.21,.03,0,.53,.18),l(t,new Ut(.055),r,.103,.58,.161),l(t,new an(.218),o,0,.83,0),c(t,a,.355,.072,.062,0,.86,.161),c(t,a,.125,.027,.04,0,.764,.188),l(t,new Zn(.247,.197,.133,10),n,0,1.027,0),c(t,n,.36,.038,.21,0,.957,.15),l(t,new Ut(.053),r,0,1.03,.22);const f=l(t,new bn(.062,8,5),16777215,0,1.11,0),d=[-1,1].map(h=>{const p=new Pt,v=new Pt;return e.add(p),t.add(v),p.position.set(h*.09,.33,0),v.position.set(h*.2,.61,0),c(p,n,.124,.24,.14,0,-.119,0),c(p,a,.14,.095,.217,0,-.28,.032),c(v,s,.11,.235,.12,0,-.102,0),l(v,new an(.075),o,0,-.246,0),{leg:p,arm:v,side:h}});function u(h,p,v,m){t.position.y=.045*Math.abs(Math.sin(h))*p-.07*Math.sin(v*Math.PI),t.rotation.z=.065*Math.sin(h)*p,t.rotation.x=.16*p,f.material.emissive.setHex(i<0?2128639:16721221),f.material.emissiveIntensity=m*2,f.material.color.setHex(i<0?3308287:14891088);for(const{leg:g,arm:_,side:y}of d){const x=Math.sin(h)*y*p;g.rotation.x=x*.79;const E=y===-i?v:0;_.rotation.x=-x*.83*(1-E),_.rotation.z=y*(.14+E*1.52)}}return{root:e,pose:u,sign:i}}function Jh(i){const e=document.createElement("canvas"),t=e.width=4096,n=e.height=1024,s=e.getContext("2d"),r=s.createLinearGradient(0,0,0,380);r.addColorStop(0,i?"#192847":"#779bb4"),r.addColorStop(.33,i?"#805f87":"#ffb688"),r.addColorStop(.56,i?"#bd8b95":"#ffdfb4"),r.addColorStop(1,i?"#566487":"#adbdcb"),s.fillStyle=r,s.fillRect(0,0,t,n);function o(c,...f){s.beginPath(),s.moveTo(f[0],f[1]);for(let d=2;d<f.length;d+=2)s.lineTo(f[d],f[d+1]);s.closePath(),s.fillStyle=c,s.fill()}(i?[["#976e89","#635879"],["#645779","#38466b"],["#425777","#203755"],["#29425a","#132941"]]:[["#e3ac98","#a48692"],["#c28f83","#766f86"],["#848597","#465e76"],["#536f78","#2b495c"]]).forEach(([c,f],d)=>{const u=26-4*d,h=t/u,p=365+d*92;for(let m=-2;m<=u+1;m++){const g=(m+u)%u,_=(m+.18*Math.sin(g*4.8))*h,y=179+d*90+58*Math.sin(g*2.7+d)+29*Math.cos(g*5.7),x=_+h*(.46+.22*Math.cos(g*3.71));o(f,_-h*.72,p,x,y,_+h*1.65,p),o(c,_-h*.72,p,x,y,_+h*.25,y+65,_+h*.43,y+88,_-h*.12,p),o(c,x,y,_+h*.9,y+(p-y)*.4,_+h*.61,y+43),d<2&&y<210&&o(i?"#c5a4b8":"#ffe5cf",x,y,x+h*.22,y+(p-y)*.2,x+4,y+19,x-10,y+35,x-8,y+21,x-h*.32,y+(p-y)*.27)}const v=s.createLinearGradient(0,p-112,0,p);v.addColorStop(0,"transparent"),v.addColorStop(1,i?"#526188":"#b0c1c9"),s.fillStyle=v,s.fillRect(0,p-112,t,n)});for(let c=-1;c<=257;c++){const f=(c+256)%256,d=c*16,u=560+57*Math.sin(f*Math.PI/16)+28*Math.cos(f*Math.PI/8),h=35+65*Math.pow(Math.sin(f*2.12),4);for(let p=0;p<3;p++){const v=u-h+p*h*.23,m=h*(.1+.043*p);o(i?"#112638":"#223e4b",d,v,d-m,v+h*.58,d+m,v+h*.58)}s.fillRect(d-8,u-3,16,n)}const l=new qu(e);return l.wrapS=Bo,l.colorSpace=yn,l}const Qh={type:"change"},yc={type:"start"},yd={type:"end"},To=new uc,jh=new ti,$1=Math.cos(70*$e.DEG2RAD),Yt=new O,Tn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ya=1e-6;class Y1 extends qp{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Gn,this._lastTargetPosition=new O,this._quat=new Gn().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $o,this._sphericalDelta=new $o,this._scale=1,this._panOffset=new O,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new O,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z1.bind(this),this._onPointerDown=K1.bind(this),this._onPointerUp=J1.bind(this),this._onContextMenu=sx.bind(this),this._onMouseWheel=ex.bind(this),this._onKeyDown=tx.bind(this),this._onTouchStart=nx.bind(this),this._onTouchMove=ix.bind(this),this._onMouseDown=Q1.bind(this),this._onMouseMove=j1.bind(this),this._interceptControlDown=rx.bind(this),this._interceptControlUp=ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=At.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qh),this.update(),this.state=At.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Yt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(To.origin.copy(this.object.position),To.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(To.direction))<$1?this.object.lookAt(this.target):(jh.setFromNormalAndCoplanarPoint(this.object.up,this.target),To.intersectPlane(jh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ya||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ya||this._lastTargetPosition.distanceToSquared(this.target)>Ya?(this.dispatchEvent(Qh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function K1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Z1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function J1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yd),this.state=At.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Q1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=At.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(yc)}function j1(i){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ex(i){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(i.preventDefault(),this.dispatchEvent(yc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yd))}function tx(i){this.enabled!==!1&&this._handleKeyDown(i)}function nx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1){this.state=At.NONE;break}this._handleTouchStartRotate(i),this.state=At.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1){this.state=At.NONE;break}this._handleTouchStartPan(i),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=At.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(yc)}function ix(i){switch(this._trackPointer(i),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=At.NONE}}function sx(i){this.enabled!==!1&&i.preventDefault()}function rx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ox(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bt(i,e=0,t=0,n=0){const s=new Pt;return s.position.set(e,t,n),i.add(s),s}function cs(i,e=.42){return Array.from({length:2*i},(t,n)=>{const s=n*Math.PI/i,r=n%2?e:1;return[r*Math.sin(s),r*Math.cos(s)]})}function ax(i,e){const t=bt(i,.197,.321,.217);t.name="shield",t.rotation.set(-.12,.51,-.09);const n=Xe(e?14721354:11980799,.45),s=Xe(e?615775:4794726,.17),r=Xe(e?6698012:1905964),o=Xe(e?16773073:16752472,.23),a=[[-.153,.104],[-.067,.126],[0,.16],[.067,.126],[.153,.104],[.15,-.011],[.125,-.086],[.083,-.126],[0,-.183],[-.083,-.126],[-.125,-.086],[-.15,-.011]];Q(t,dt(a,.036,.006),r),Q(t,dt(a,.014,.006),n,0,0,.022),Q(t,dt(a,.009,.002),s,0,0,.035).scale.set(.873,.877,1),Q(t,dt(cs(4,.4),.09,.025),n,0,0,.045).scale.set(.071,.098,.067),Q(t,new Ut(.034),o,0,0,.054).scale.set(.84,1.3,.52);for(const l of[-1,1]){for(const[f,d]of[[.119,.081],[.087,-.073]])Q(t,new an(.012),n,l*f,d,.043);const c=Q(t,dt([[0,-.14],[.085,-.075],[0,-.112]],.004,.001),o,0,0,.042);c.scale.x=l}Wi(t,r,.017,[-.072,0,-.03],[0,0,-.09],[.072,0,-.03])}function lx(i,e){const t=Xe(e?9318957:13207096),n=Xe(e?12089123:10472925,.55),s=Xe(1513256),r=bt(i,0,.42,.165);r.name="lanyard";for(const c of[-1,1])Wi(r,t,.009,[c*.154,.11,-.16],[c*.14,.06,-.045],[c*.077,-.02,.022],[0,-.074,.042]);const o=bt(r,0,-.096,.051);o.name="whistle",o.rotation.x=.48;const a=Q(o,Gt([[0,-.055],[.042,-.055],[.046,-.044],[.046,.044],[.042,.055],[0,.055]],12),n);a.rotation.z=Math.PI/2;for(const c of[-1,1])Q(o,new In(.031,.006,5,12),s,c*.057,0,0).rotation.y=Math.PI/2;const l=Q(o,dt([[-.036,0],[.036,0],[.025,.095],[-.025,.095]],.033,.004),n,0,.022,0);l.rotation.x=-.72,Q(o,new Zt(.046,.016,.026),s,0,.052,-.013).rotation.x=-.72,Q(o,new In(.019,.006,5,10),n,0,0,.051)}function cx(i,e){const t=bt(i),n=Xe(e?12013603:14653762,.36),s=Xe(16773075),r=Xe(10693158);for(const o of[-1,1]){const a=bt(t,o*.223,.739,.04);a.rotation.y=o*Math.PI/2,Q(a,pt([[-.027,.073,.059,0],[.053,.089,.092,.057],[.115,.071,.074,.142],[.187,.048,.045,.204],[.283,.017,.023,.228],[.353,0,0,.22]],9),s),Q(a,pt([[-.044,.088,.08,0],[.017,.104,.116,.023],[.061,.091,.088,.064]],9),n);const l=Q(t,dt([[0,0],[.105,.074],[.256,.036],[.205,-.002],[.231,-.053],[.103,.012]],.019,.005),r,-.18,.645,-.04);l.rotation.y=o*.78+Math.PI,l.position.z=o*.072}return Q(t,Gt([[.295,.616],[.312,.636],[.316,.68],[.306,.703]],20),r),Q(t,new In(.072,.014,7,18),n,0,.356,.24),t}function eu(i,e){const t=Xe(e?7550507:1840944),n=Xe(1446950),s=Xe(e?16365392:10406379,.35),r=[-1,1].map(o=>{const a=bt(i);return Q(a,pt([[.002,.049,.097,.032],[.019,.056,.104,.032],[.032,.053,.101,.031]],9),n),Q(a,pt([[.029,.056,.103,.033],[.066,.054,.094,.035],[.089,.046,.048,0],[.17,.047,.05,0],[.202,.039,.037,0],[.21,0,0,0]],9),t),Q(a,pt([[.103,.049,.052,0],[.114,.052,.054,0],[.122,.048,.052,0]],9),s),Q(a,new Ut(.025),s,0,.079,.062).scale.z=.58,{side:o,foot:a}});return(o,a,l,c,f,d,u=0)=>{for(const{side:h,foot:p}of r){const v=(c+(h>0?1:0))%2/2,m=v>.5?Math.sin((v-.5)*Math.PI*2):0,g=f*(v<.5?.5-2*v:$e.smoothstep(v,.5,1)-.5);p.visible=o>.006,p.scale.setScalar(o),p.rotation.set(m*(.56-2.7*(v-.66)),d,.088*h*m,"YXZ"),p.position.set(a+o*(g*Math.sin(d)+h*.115*Math.cos(d)),u+.096*m*o,l+o*(g*Math.cos(d)-h*.115*Math.sin(d)))}return o*(.135+.047*Math.abs(Math.sin(c*Math.PI)))}}const hx={p:[.267,.45],r:[.346,.72],n:[.325,.33],b:[.311,.78],q:[.36,.91],k:[.38,.99]},ia={p:.83,r:.916,n:1.199,b:1.289,q:1.324,k:1.479};function tu(i,e){const t=new Pt,n=e==="w";t.userData.color=e;const s=Xe(n?16772035:3425892),r=Xe(n?13272887:9289181,.38),o=Xe(n?7419928:1318972),a=Xe(n?1540727:12015955,.2),[l,c]=hx[i],f=[[0,0],[l*.91,0],[l,.04],[l,.093],[l*.86,.13],[l*.8,.151],[l*.76,.193],[l*.66,.206]],d=i==="r"?[[.21,.26],[.22,.55],[.29,.62],[.313,.69],[.313,.74],[.205,.74],[.205,.665],[0,.665]]:i==="n"?[[.214,.26],[.236,.29],[.21,c],[0,c]]:[[l*.54,.259],[l*.43,c*.71],[l*.48,c-.102],[l*.72,c-.044],[l*.74,c],[0,c]],u=i==="n"?bt(t):t;i==="n"&&(u.name="plinth"),Q(u,Gt([...f,...d]),s),Q(u,Gt([[l*1.004,.05],[l*1.008,.076],[l,.082]]),r);const h=i==="r"?.306:l*.75;if(Q(u,Gt([[h*.93,c-.047],[h*1.03,c-.03],[h*1.03,c-.011],[h*.94,c+.002]]),r),i==="p")ax(t,n),Q(t,pt([[.421,.106,.106,0],[.52,.194,.194,0],[.64,.211,.211,0],[.74,.167,.167,0],[.81,.086,.086,0],[.83,0,0,0]],14),s);else if(i==="r"){for(let p=0;p<6;p++){const v=new Pt;t.add(v),v.rotation.y=p*Math.PI/3,Q(v,dt([[-.103,0],[.103,0],[.092,.147],[.07,.171],[-.07,.171],[-.092,.147]],.106,.01),s,0,.735,.251),Q(v,dt([[-.025,0],[0,.035],[.025,0],[0,-.035]],.01,.003),r,0,.82,.318)}Q(t,Gt([[.209,.233],[.219,.284],[.218,.324]]),o)}else if(i==="n"){const p=bt(t,0,.33,0);p.name="neck";const v=bt(p,0,-.33,0);v.name="horse",Q(v,pt([[.28,.21,.205,0],[.4,.205,.226,-.025],[.57,.157,.18,-.086],[.72,.126,.159,-.075],[.85,.137,.164,-.045],[.98,.12,.143,0],[1.047,.062,.105,0],[1.06,0,0,0]],12),s);const m=Q(v,pt([[-.3,.105,.094,0],[-.263,.117,.11,0],[-.168,.097,.088,0],[.035,.152,.147,0],[.145,.144,.139,0],[.233,.086,.091,0],[.248,0,0,0]],12),s,0,.872,.13);m.rotation.x=-1.05;const g=Q(m,pt([[-.412,0,0,.023],[-.406,.068,.052,.022],[-.378,.112,.094,.009],[-.336,.127,.106,0],[-.296,.115,.104,-.003],[-.256,.11,.1,0],[-.248,0,0,0]],14),Xe(n?14989452:5334409));g.name="muzzle";const _=Q(v,dt([[.03,1.017],[-.103,1.075],[-.21,1],[-.187,.977],[-.292,.882],[-.247,.87],[-.343,.748],[-.297,.73],[-.378,.567],[-.331,.56],[-.35,.405],[-.236,.452],[-.18,.74]],.091),o);_.rotation.y=-Math.PI/2;for(const y of[-1,1]){Q(v,pt([[.989,.061,.079,0],[1.076,.054,.072,-.009],[1.199,0,0,.037]],7),s,y*.088),Wi(v,r,.013,[y*.116,1.026,-.058],[y*.159,.86,.089],[y*.101,.725,.342]),Q(v,new Ut(.034),a,y*.157,.847,.098);const x=Q(g,new bn(.024,9,7),o,y*.063,-.375,.081);x.rotation.set(.68,.4*y,.27*y),x.scale.set(.76,1.1,.29)}Q(m,Gt([[.116,-.246],[.116,-.207]],12),r)}else if(i==="b"){lx(t,n);const p=Q(t,dt([[-.109,0],[-.182,.13],[-.139,.257],[-.012,.442],[.096,.311],[-.038,.141],[-.008,.113],[.128,.261],[.181,.14],[.109,0]],.174,.011),s,0,.766);p.rotation.y=.27,Q(t,new Ut(.054),r,0,1.235)}else if(i==="q"){Q(t,pt([[c-.04,.222,.222,0],[1.04,.264,.264,0],[1.12,.154,.154,0],[1.18,0,0,0]],16,.09),s);for(let p=0;p<8;p++){const v=new Pt;t.add(v),v.rotation.y=p*Math.PI/4;const m=Q(v,dt([[-.075,0],[.075,0],[.084,.15],[0,.305],[-.084,.15]],.038,.008),r,0,.908,.209);m.rotation.x=.37,Q(v,new an(.041),a,0,1.2,.322)}Q(t,new an(.094),r,0,1.23)}else Q(t,pt([[.946,.22,.22,0],[1.057,.267,.267,0],[1.135,.19,.19,0],[1.183,.08,.08,0],[1.2,0,0,0]],16,.08),s),Q(t,dt([[-.055,0],[.055,0],[.04,.13],[.15,.12],[.15,.214],[.04,.204],[.05,.306],[-.05,.306],[-.04,.204],[-.15,.214],[-.15,.12],[-.04,.13]],.083),r,0,1.163),Q(t,new Ut(.055),a,0,1.332,.058);return t.traverse(p=>{p instanceof it&&(p.castShadow=!0)}),t.scale.setScalar(.92),t}function nr(i,e){return Math.atan2(-i,-e)}const Sd={p:[.637,.186],n:[.927,.157],b:[.596,.148],q:[.714,.158],k:[.765,.164],r:[.51,.207]},ux={p:.211,r:.218,b:.147,n:.152,q:.167,k:.178};function dx(i,e,t){const n=e==="n",s=bt(i.getObjectByName("horse")??i);s.name="face";const[r,o]=Sd[e];s.position.set(0,r,o);const a=new on({color:1445665}),l=new on({color:16775647}),c=new on({color:13236991}),f=new on({color:2520728}),d=i.userData.color==="b"?new on({color:12110820}):a,u=[-1,1].map(y=>{const x=new Pt;s.add(x),x.position.x=y*(n?.122:.073),x.rotation.y=y*(n?1.06:.18),x.rotation.x=-.16,n&&x.scale.setScalar(.81);const E=Q(x,new bn(.072,10,7),l);E.scale.z=.72;const b=Q(x,new bn(.037,9,6),a,0,0,.043),M=Q(x,dt([[-.052,.005],[-.025,.018],[.022,.017],[.052,.008],[.046,-.006],[-.01,0],[-.045,-.008]],.009,.002),d,0,.092,n?.035:.055),S=Q(x,new In(.051,.011,7,16,Math.PI),d,0,0,.049);S.scale.set(1,.51,1);const A=Q(b,new bn(.012,6,5),c,-.011,.012,.033),C=Q(b,new Os(.021,.032,14),f,0,0,.031),L=Q(x,new bn(.012,6,5),c,y*.026,-.058,.031);return L.scale.set(1.37,.54,.67),{eye:E,iris:b,brow:M,lid:S,shine:A,color:C,tear:L,s:y}}),h=new Pt;s.add(h),h.position.set(0,n?-.253:-.094,n?.339:.037),n&&(h.rotation.x=.32);const p=Q(h,new In(.051,.012,5,12,Math.PI),a);i.userData.color==="b"&&(p.material=d);const v=Q(h,new Os(.012,.036,10),a),m=Q(h,new Xo(.046,14),a),g=Q(h,new Os(.044,.051,14),new on({color:13737090}),0,0,.002),_=Q(h,new Xo(.022,10),new on({color:11818584}),0,-.021,.003);return _.scale.set(1.15,.42,1),s.traverse(y=>{y instanceof it&&(y.castShadow=!1)}),(y,x,E=0)=>{const b=y+t*3.71,M=x==="judge",S=x==="yawn",A=x==="wary",C=y?Math.pow(Math.max(0,Math.cos(b*1.72)),220):0,L=x==="check"||x==="shock",U=x==="happy"||x==="wink",I=x==="awe",P=I||L||x==="wonder"||x==="down";for(const{eye:G,iris:$,brow:W,lid:ee,shine:Y,color:te,tear:se,s:_e}of u){const Z=x==="sleep"||x==="brace"||x==="wink"&&_e===1,V=I?1.19+.04*Math.sin(b*6):Z?0:x==="wink"?1:Math.max(0,(M?_e===1?.59:.84:S?.16:A?.88:P?1.22:U?.84:1)-C);ee.visible=V<.24,ee.rotation.z=x==="sleep"?Math.PI:x==="brace"?_e*.31:0,G.visible=$.visible=!ee.visible,G.scale.y=V,$.scale.y=V,$.position.x=M?-.006*_e:A||x==="check"?E*.026:I?-.01*_e:n?-_e*.018:.014*Math.sin(b*2.35),$.position.y=M?.008:I?.039+.002*Math.sin(b*18):Z?0:x==="down"?-.023:P?.022:0,Y.visible=te.visible=se.visible=I,W.rotation.z=M?_e===1?.36:.17:A?-.31*_e:_e*(I?-.32:L?-.47:x==="alert"||x==="brace"?.38:.05*Math.sin(b)),W.position.y=M?_e===1?.063:.091:I?.119+.003*Math.cos(b*16):P?.115:Z?.067:.093}p.visible=!P&&!S,p.rotation.z=M||A||x==="brace"||x==="sleep"?0:Math.PI,p.scale.y=M?.52:U?.85:.29,v.visible=P&&!I,v.scale.setScalar(L?1:.64),m.visible=g.visible=_.visible=I||S,m.scale.set(S?.76:1.37,S?1.04:.79+.09*Math.sin(b*7),1),g.scale.copy(m.scale),h.position.y=(n?-.253:-.094)-(I?.013:0)}}const Ka=$e.smoothstep,nu=Math.PI*2,vi=.323,Ni=.308,iu=.27;function bd(i,e){const t=i.getObjectByName("plinth"),n=i.getObjectByName("neck"),s=bt(i,0,.32,0),r=bt(s,0,-.32,0),o=Xe(e?16772035:3425892),a=Xe(e?7419928:1054771),l=Xe(e?13337405:10337766,.35),c=Xe(e?548958:7938866),f=Xe(2629689),d=Q(r,pt([[-.49,0,0,0],[-.441,.14,.151,0],[-.347,.2,.208,0],[-.245,.19,.196,.013],[-.075,.174,.165,.027],[.09,.212,.211,.014],[.222,.211,.22,0],[.315,.153,.165,0],[.373,0,0,0]],12),o,0,.341,-.17);d.rotation.x=Math.PI/2;for(const v of[-1,1]){const m=Q(r,dt([[-.17,.102],[-.082,.15],[.153,.086],[.129,-.093],[.078,-.14],[-.112,-.135]],.016,.005),c,v*.18,.41,-.285);m.rotation.y=v*Math.PI/2,Q(r,new Ut(.052),l,v*.2,.36,-.271).scale.x=.36,Wi(r,l,.013,[v*.194,.474,-.133],[v*.204,.302,-.161],[v*.203,.285,-.39],[v*.198,.425,-.458])}Q(r,pt([[.48,.166,.19,-.292],[.545,.154,.174,-.309],[.614,.112,.156,-.31],[.626,0,0,-.31]],10),a);const u=bt(r,0,.425,-.558);Q(u,pt([[0,0,0,0],[.025,.052,.059,.095],[.083,.076,.088,.183],[.146,.093,.092,.259],[.266,.072,.062,.328],[.319,.042,.049,.39],[.335,0,0,.491]],9,.13),a);for(const v of[-1,1]){const m=Q(u,pt([[.02,.024,.044,.089],[.093,.052,.072,.19],[.17,.048,.057,.304],[.229,.027,.049,.414],[.241,0,0,.505]],7),a,.047*v);m.rotation.z=.108*v}u.rotation.x=-2.83;const h=Array.from({length:4},(v,m)=>{const g=m<2,_=m%2?1:-1,y=bt(r,_*.116,.326,g?.043:-.489),x=bt(y,0,-vi,0),E=bt(x,0,-Ni,0);return Q(y,pt([[-vi-.016,.046,.048,0],[-.261,.055,.061,.003],[-.142,.075,.088,g?-.019:.018],[-.032,.094,.132,0],[.097,.071,.089,0],[.131,0,0,0]],8),o),Q(x,pt([[-Ni-.01,.036,.044,0],[-.208,.037,.04,-.015],[-.08,.04,.05,-.015],[.01,.058,.068,0],[.051,0,0,0]],8),o),Q(x,pt([[-.269,.042,.049,-.003],[-.238,.043,.049,-.009]],8),l),Q(E,pt([[-.07,0,0,.024],[-.069,.059,.084,.024],[-.047,.06,.082,.026],[.008,.044,.052,0],[.02,0,0,0]],8),f),{hip:y,knee:x,ankle:E,front:g,phase:[0,.13,.56,.67][m]}});function p(v,m,g,_=.174){const y=Ka(v,0,1);t.scale.setScalar(Math.max(.001,1-Ka(v,.02,.78))),t.visible=v<.78,s.visible=v>.01,s.scale.setScalar(Math.max(.001,y));const x=Math.sin(m*nu);n.rotation.x=y*(.118*x*(1-g)-.21*g),u.rotation.x=-3.13+.14*x+.319*g,u.rotation.z=.24*Math.sin(m*nu-.3);const E=(.027+.027*x)*(1-g);for(const{hip:b,knee:M,ankle:S,front:A,phase:C}of h){const L=((m+C)%1+1)%1,U=.42,I=Math.max(0,(L-U)/(1-U)),P=_*(L<U?1-2*L/U:-1+2*Ka(I,0,1)),G=$e.lerp(P,A?.25:-.244,g),$=(A?.16:.137)*Math.sin(Math.PI*I),W=.326+iu-.069+E-$e.lerp($,.204,g),ee=Math.min(vi+Ni-.001,Math.hypot(W,G)),Y=A?1:-1,te=Math.atan2(G,W),se=Math.acos($e.clamp((ee*ee+vi*vi-Ni*Ni)/(2*vi*ee),-1,1)),_e=Math.acos($e.clamp((ee*ee-vi*vi-Ni*Ni)/(2*vi*Ni),-1,1));b.rotation.x=-te-Y*se,M.rotation.x=Y*_e,S.rotation.x=-b.rotation.x-M.rotation.x+.41*(g+$)}return i.scale.y*y*(iu+E)}return{pose:p,dispose(){ts(s),t.scale.setScalar(1),t.visible=!0,n.rotation.x=0}}}function An(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}const ye=$e.smoothstep,Cn=$e.lerp,lt=(i,e,t)=>$e.clamp((i-e)/(t-e),0,1),Ft=(i,e,t)=>Math.sin(Math.PI*ye(i,e,t)),Hn=i=>4*i*(1-i),Jn=Math.PI*2;function vn(i){return new on({color:i,toneMapped:!1,side:Rn})}function Uo(i,e,t){const n=new Vi({uniforms:{tint:{value:new xt(e)},strength:{value:0}},transparent:!0,blending:il,depthWrite:!1,side:Rn,vertexShader:`varying vec2 v;
      void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      uniform vec3 tint;
      uniform float strength;
      void main(){
        float d=length(v);
        float a=pow(max(0.,1.-d),3.);
        gl_FragColor=vec4(tint,a*strength);
      }`}),s=Q(i,new Nr(t*2,t*2),n);return s.castShadow=s.receiveShadow=!1,{mesh:s,shine(r){s.visible=r>.002,n.uniforms.strength.value=r}}}function Or(i,e=16764498,t=14){const n=bt(i),s=vn(e),r=vn(16774869),o=Array.from({length:t},(l,c)=>{const f=c%3===0?dt(cs(5,.51),.21,.025):new Ut(1),d=Q(n,f,c%3===1?r:s);d.castShadow=!1;const u=2.4*c;return{mesh:d,x:Math.cos(u),y:Math.sin(u),z:.4*Math.cos(c*13.4),speed:.45+.5*(c*17%11)/11}}),a=Uo(n,e,.85);return a.mesh.position.z=.06,(l,c,f,d,u=1)=>{n.position.set(c,f,d),n.visible=l>0&&l<1,n.scale.setScalar(u),a.shine(1-ye(l,0,.49)),o.forEach(({mesh:h,x:p,y:v,z:m,speed:g},_)=>{const y=(.11+l*(2-l))*g,x=.072*(1-l)*ye(l,0,.074);h.position.set(y*p,y*v-.41*l*l+y*.32,y*m),h.rotation.set(.34*l,l*1.1,_+l*3),_%3?h.scale.set(.36*x,x*(.7+1.3*(1-l)),x*.41):h.scale.setScalar(x)})}}function bi(i,e=10){const t=bt(i),n=Xe(14005638),s=Xe(14994339),r=Array.from({length:e},(o,a)=>{const l=Q(t,new Ir(1,0),a%2?n:s);return l.castShadow=!1,l});return(o,a,l,c=1)=>{t.visible=o>0&&o<1,t.position.set(a,.004,l),t.scale.setScalar(c),r.forEach((f,d)=>{const u=lt(o,d%4*.06,.82+d%3*.08),h=.16+(.37+.14*(d%3))*u*(2-u),p=Math.sin(u*Math.PI)*.084*(.75+d%3*.24);f.position.set(Math.cos(d*2.4)*h,p*.72+.11*u,Math.sin(d*2.4)*h),f.rotation.set(d,u,d-u),f.scale.set(1.3*p,p,p)})}}function Ed(i,e){const t=bt(i,0,.018,0),n=vn(e);n.transparent=!0,n.depthWrite=!1;for(let s=0;s<2;s++){const r=Q(t,new Os(.93-s*.17,1-s*.2,48),n);r.rotation.x=-Math.PI/2,r.castShadow=!1}return(s,r)=>{t.visible=s>0&&s<1,t.scale.setScalar(.14+r*s*(2-s)),n.opacity=.76*(1-s)}}function wd(i,e,t,n,s){const r=lt(e,0,.68),o=lt(e,.68,1),a=e*(1.28-.28*e),l=i.userData.type,c=ia[l],f={p:.277,r:.356,b:.32,n:.45,q:.39,k:.39}[l];i.scale.multiplyScalar(1-ye(e,.641,.99));const d=-Math.PI*(s*r+.5*o),u=.5*c*i.scale.x,h=u*Math.abs(Math.cos(d))+f*i.scale.x*Math.abs(Math.sin(d)),p=Cn(u,f*i.scale.x,r)+n*Hn(r),v=Math.max(p,h)+n*.26*Hn(o);i.position.set(a*t+u*Math.sin(d),v-u*Math.cos(d),.11*a),i.rotation.set(0,Cn(-.43,4.52,a),d,"ZXY"),i.visible=e<.99}function fx(i,e){const t=bt(i),n=Xe(e?15310135:10381774,.44),s=Xe(e?9584147:2429753,.23),r=vn(e?16776417:15711487),o=vn(e?5636069:16733946),a=Xe(e?16773045:5773216,.18),l=Xe(e?16760411:2100807,.26);a.emissive.setHex(e?10386231:3737711),l.emissive.setHex(e?6437640:1638966);const c=[[0,0],[.117,.274],[.117,.98],[.164,1.067],[.119,1.185],[0,1.21]];for(const d of[-1,1]){const u=bt(t);u.scale.x=d,Q(u,dt(c,.047,.003),d>0?a:l),Q(u,dt([[0,.04],[.108,.277],[.108,.984],[.128,1.018],[.129,.271]],.013,.002),r,0,0,.026),Q(u,dt([[0,.189],[.039,.323],[.039,.823],[.074,.89],[.018,1],[0,.992]],.006,.002),s,0,0,.032);for(let h=0;h<3;h++){const p=Q(u,dt([[.05,0],[.287,.05],[.542,.258],[.479,.081],[.276,-.051],[.1,-.108]],.065,.006),h===1?a:n,0,1.194-h*.057,.007+h*.008);p.scale.x=1-h*.178,p.rotation.z=-h*.147}}for(const d of[.46,.62,.78])Q(t,dt([[0,-.061],[.022,0],[0,.061],[-.022,0]],.008,.001),r,0,d,.04);Q(t,Gt([[0,1.18],[.086,1.214],[.057,1.301],[.049,1.53],[.069,1.55],[0,1.58]],10),s);for(let d=0;d<4;d++)Q(t,new In(.051,.012,6,12),n,0,1.323+d*.059).rotation.x=1.42;return Q(t,new Ut(.088),o,0,1.618).scale.y=1.32,Q(t,dt(cs(4,.59),.28,.022),n,0,1.14,.033).scale.set(.191,.245,.238),Q(t,new Ut(.112),o,0,1.14,.113).scale.set(.81,1.39,.51),Q(t,dt(cs(4,.185),.014,.002),r,.081,1.21,.17).scale.set(.05,.13,.06),t}function px(i,e){const t=bt(i),n=Xe(e?16764267:6890162,.26),s=vn(e?16775109:14263807),r=vn(e?16756290:9320703);for(const o of[.385,.514,.557,.801]){const a=Q(t,new In(o,o===.514?.028:.008,5,64),o===.514?n:s);a.castShadow=!1}for(let o=0;o<16;o++){const a=bt(t);a.rotation.z=o*Jn/16;const l=Q(a,dt([[0,.535],[-.054,.672],[0,.785],[.054,.672]],.015,.002),o%2?n:r);if(l.castShadow=!1,Q(a,new Ut(.038),s,0,.673,.018).scale.set(.54,1.45,.64),o%2===0){const f=Q(a,dt([[0,.767],[.038,.84],[0,1.058],[-.038,.84]],.014,.002),n);f.castShadow=!1}}return t}function mx(i,e){const t=bt(i),n=Xe(e?11874626:4527214,.06),s=Xe(e?16761182:13214719,.28),r=Xe(e?16773079:10381774,.12);for(const p of[n,s,r])p.side=Rn;const o=[0,.075,.137,.233,.43,.58,.74,.88,.92,.968,1],a=26,l=new zi(new Float32Array(o.length*(a+1)*3),3);l.setUsage(u0);const c=[[],[],[]];for(let p=1;p<o.length;p++)for(let v=0;v<a;v++){const m=v+p*(a+1),g=v===0||v===a-1||p===2||p===9?1:p===1||p===10?2:0;c[g].push(m-a-1,m,m+1,m-a-1,m+1,m-a)}const f=new qt;f.setAttribute("position",l),f.setIndex(c.flat());let d=0;for(const[p,v]of c.entries())f.addGroup(d,v.length,p),d+=v.length;const u=new it(f,[n,s,r]);return u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,t.add(u),Q(t,new Ut(.052),s,0,.481,.21).scale.set(1,1.37,.65),Q(t,new Ut(.032),vn(e?4582853:15569407),0,.481,.242),(p,v,m)=>{if(t.visible=m>.01,!!t.visible){t.position.copy(p.position),t.rotation.copy(p.rotation),t.scale.copy(p.scale);for(let g=0;g<=a;g++){const _=g/a;for(const[y,x]of o.entries()){const E=x*m,b=Cn(.39,1.117,E),M=b+_*(Jn-2*b),S=.029*Math.sin(7*Jn*_+.45*Math.sin(v*8)),A=E*E*(.72+.21*Math.sin(v*17-4*E+5*_)),C=.186+.243*E+S*(.28+E);l.setXYZ(g+y*(a+1),Math.sin(M)*C-.23*A,.53-.693*E+A*.116+.042*Math.sin(3*Jn*_-13*v)*E,C*Math.cos(M)-.301*A)}}l.needsUpdate=!0,f.computeVertexNormals()}}}function gx(i,e,t,n,s){const r=ia[t.userData.type]*t.scale.y,o=fx(i,n),a=px(i,n),l=mx(i,n),c=n?16761952:7805951,f=n?16774869:14061823,d=Or(i,f,29),u=Ed(i,c),h=Uo(i,c,2.4),p=Uo(o,f,.87);p.mesh.position.set(0,1.14,.168);const v=Uo(i,f,2.5);v.mesh.position.set(0,.66,.3);const m=new ea(c,0,4.2,1.6);i.add(m);const g=bt(i,0,.012,0);g.rotation.x=-Math.PI/2;const _=vn(f),y=vn(c),x=vn(c);x.transparent=!0,x.depthWrite=!1;for(const S of[.44,.56,.59]){const A=Q(g,new In(S,.008,5,44),_);A.castShadow=!1}for(let S=0;S<10;S++){const A=bt(g);A.rotation.z=S*Jn/10,Q(A,dt([[0,.64],[.027,.728],[0,.84],[-.027,.728]],.008,.001),y).castShadow=!1}const E=Array.from({length:11},(S,A)=>{const C=2.4*A,L=A%3?.046:.164,U=Q(i,dt([[-L,0],[L,0],[.071,4.4],[-.071,4.4]],.002,0),x,Math.cos(C)*.52,.012,-.2-Math.abs(Math.sin(C))*.32);return U.castShadow=!1,U}),b=Array.from({length:38},(S,A)=>{const C=Q(i,A%4?new Ut(.032):dt(cs(4,.25),.014,.001),A%3?_:y);return C.castShadow=!1,C}),M=n?"choir":"abyss";return{duration:qs.judgement,sample:.59,cues:[[.012,M],[.168,"beam"],[.306,"sigh"],[.435,"chime"],[.594,"draw"],[.637,"swing"],[.69,"thunder"],[.74,"clang"],[.844,"chime"]],pose(S){const A=ye(S,0,.23)*(1-ye(S,.704,.923)),C=ye(S,.131,.276)*(1-ye(S,.356,.526)),L=ye(S,.36,.549)*(1-ye(S,.745,.94)),U=lt(S,.613,.69),I=ye(S,.04,.235)*(1-ye(S,.758,.972)),P=Ft(S,.705,.806),G=lt(S,.705,1),$=ye(S,.865,1),W=Ft(S,.36,.613);e.position.set(-1.04*(1-$),.29*A+.036*A*Math.sin(S*Jn*3)+.135*Hn($),0),e.rotation.set(-.122*A+.173*P,.39+.21*A,.085*A-.188*P),l(e,S,A),e.userData.mood=S<.18?"alert":S<.48?"brace":S<.77?"alert":S<.816?"wink":"happy",t.userData.mood=S<.09?"idle":S<.18?"wonder":S<.69?"awe":"brace";const ee=ye(S,.08,.28)*(1-ye(S,.646,.69)),Y=lt(S,.69,.742),te=2*(1.446-r)*.052/(.077*(r-.026)),se=ye(Y,0,1)+te*Y*(1-Y)*(1-Y);t.rotation.set(-.174*ee,-.4+.41*ee,.016*Math.sin(S*112)*ee),t.position.set(0,.033*ee,0),t.scale.multiplyScalar(1-se),t.visible=S<.742,a.position.set(0,2.216+.12*W,-.24),a.rotation.set(-.36+.19*L,0,.46*S+1.06*U),a.scale.setScalar(ye(S,.297,.475)*(1-ye(S,.698,.844))),o.position.set(0,Cn(1.446+.213*W,r,U*U)-(r-.026)*se,-.009),o.rotation.y=.18-.57*W+.23*U,o.scale.setScalar(ye(S,.387,.553)*(1-ye(S,.797,.91))),o.visible=S>.387&&S<.91,g.rotation.z=S*1.65,g.scale.setScalar(I+.26*P),h.mesh.position.set(0,2.11,-.39),h.shine(L*.96),v.shine(P),p.shine(L),m.position.set(-.13,1.52+.58*L-.63*P,.39),m.intensity=I*(n?1.06:1.88)+P*4,x.opacity=(.062+.15*P)*I,E.forEach((Z,V)=>{Z.rotation.z=.074*Math.sin(V+S*2)*(1-U)}),b.forEach((Z,V)=>{const de=(S*.83+V*.67)%1,ve=V*2.39+S*2.38,De=.37+.069*(V%7)+G*1.64;Z.position.set(Math.sin(ve)*De,Cn(de*2.35,.2+G*(2.5+1.2*Math.sin(V)),ye(S,.703,.8)),Math.cos(ve)*De),Z.rotation.set(S*2+V,0,S*3+V);const ge=I*(.35+.66*Math.sin(Math.PI*de))*(V%4?1:.061);Z.scale.set(ge,ge*(1.7+G),ge)}),d(lt(S,.703,.9),0,.46,.16,1.65),u(lt(S,.708,.91),1.84);const _e=.049*Math.sin(G*51)*P;return{x:Cn(-.48+.274*L+.47*$,0,C),y:Cn(.746+.808*L,s+.137,C)+_e,width:Cn(2.62+.77*L,1.26,C),height:Cn(2.06+1.79*L,1.14,C),pan:-.19+.23*ee+.28*L+.14*G,tilt:.268-.299*C-.15*L+.08*G}}}}function Sc(i,e,t){const n=t==="king",s=t==="guard",r=bt(i),o=bt(r),a=bt(r),l=bt(r);r.name=s?"left-arm":"right-arm",o.name="shoulder",a.name="elbow",l.name=s?"left-hand":"right-hand",r.position.set((s?1:-1)*(n?.155:.127),n?.56:.35,n?.053:.046);const c=n?.329:s?.163:.249,f=n?.349:s?.171:.273,d=n?1:s?.69:.81,u=Xe(e?n?11021632:1398353:n?5384578:6431552),h=Xe(e?n?7345702:737599:n?3611485:4724013),p=Xe(e||n?16364624:12770559,.36),v=Xe(e?16773075:12900079),m=Xe(e?758910:10514905,.25);n&&(Q(r,pt([[-.068,.068,.071,0],[-.016,.121,.121,0],[.033,.127,.123,0],[.077,.103,.105,0],[.095,.056,.076,0],[.099,0,0,0]],12),u),Q(r,pt([[.019,.13,.129,0],[.032,.134,.131,0],[.044,.125,.124,0]],12),p),Q(r,new Ut(.034),p,-.045,.012,.124).scale.set(.81,1.22,.43)),Q(o,pt([[-.073,0,0,0],[-.05,.081,.081,0],[.027,.118,.118,0],[.09,.105,.105,0],[.13,.089,.089,0],[.142,.072,.072,0]],16,.135),u).scale.setScalar(d);const _=(L,U,I)=>{Q(L,Gt([[I-.007,U-.011],[I,U-.006],[I,U+.006],[I-.006,U+.01]],12),p)};_(o,.12*d,.098*d),Q(o,Gt([[.091*d,.085*d],[.076*d,c*.69],[.068*d,c]],12),h),Q(a,new bn(.078*d,12,8),h),Q(a,Gt([[.07*d,0],[.087*d,.05],[.076*d,f*.67],[.057*d,f]],12),u),Q(a,Gt([[.075*d,f-.145*d],[.099*d,f-.134*d],[.091*d,f-.053*d],[.072*d,f-.025*d],[.058*d,f]],12),h);for(const[L,U]of[[.13,.102],[.05,.093]])_(a,f-L*d,U*d);n&&Q(a,new Ut(.035),m,0,f-.09,.093),Q(a,new bn(.062*d,10,7),v,0,f);const y=new O,x=new O,E=new O(0,1,0),b=new O,M=new Gn,S=new Gn,A=new O;function C(L,U=0){if(r.visible=L>.001,!r.visible)return;r.scale.setScalar(L),s||(M.copy(i.quaternion).invert(),l.position.sub(i.position).applyQuaternion(M).divide(i.scale),l.quaternion.premultiply(M)),y.subVectors(l.position,r.position);const I=$e.clamp(y.length(),.094,c+f-.003);y.normalize(),l.position.copy(y).multiplyScalar(I);const P=(I*I+c*c-f*f)/(2*I),G=Math.sqrt(Math.max(0,c*c-P*P));if(s?x.set(.87,-1,-.08):n?x.set(-.83,-1,-.14):x.set(-.74,-.16-1.11*U,-1.34+1.13*U),x.addScaledVector(y,-x.dot(y)).normalize(),a.position.copy(y).multiplyScalar(P).addScaledVector(x,G),o.quaternion.setFromUnitVectors(E,b.copy(a.position).normalize()),a.quaternion.setFromUnitVectors(E,b.subVectors(l.position,a.position).normalize()),n){A.copy(E).applyQuaternion(l.quaternion);const $=A.angleTo(b),W=Math.max(0,$-.51);if(W>0){const ee=W*W/((W+.2)*$);S.setFromUnitVectors(A,b).slerp(_x,1-ee),l.quaternion.premultiply(S)}}}return{hand:l,silk:v,reach:C,dispose:()=>ts(r)}}const _x=new Gn;function vx(i,e){const t=i.getObjectByName("shield"),n=t.position.clone(),s=t.rotation.clone(),{hand:r,silk:o,reach:a,dispose:l}=Sc(i,e,"guard");Q(r,pt([[-.074,0,0,0],[-.059,.054,.047,0],[.04,.061,.055,0],[.065,.039,.037,0],[.071,0,0,0]],10),o),r.add(t),t.position.set(0,0,.089),t.rotation.set(0,0,0);const c=new O;return{pose(f,d,u){r.rotation.set(s.x+.198*f,s.y-.42*f+.084*d,s.z+.157*f-.096*u),r.position.copy(n),r.position.x+=.107*d-.092*f,r.position.y+=.157*f+.043*d-.037*u,r.position.z+=.161*f+.058*d,r.position.sub(c.copy(t.position).applyQuaternion(r.quaternion)),a(1)},dispose(){i.add(t),t.position.copy(n),t.rotation.copy(s),l()}}}function xx(i,e){Q(i,pt([[-.05,0,0,0],[-.022,.069,.056,0],[.043,.114,.068,0],[.105,.147,.069,0],[.156,.146,.058,0],[.19,.12,.038,0],[.2,0,0,0]],14),e);const t=[.15,.191,.205,.179].map((s,r)=>{const o=bt(i,(r-1.5)*.069,.145,0),a=r===0?.035:.038,l=Q(o,pt([[-.035,a*.7,a*.78,0],[.018,a*1.07,a*1.12,0],[s*.52,a,a,.009],[s*.78,a*.94,a*.95,.019],[s-.012,a*.76,a*.81,.026],[s+.003,a*.48,a*.49,.03],[s+.007,0,0,.03]],10),e);return l.scale.z=1.025,o}),n=bt(i,.093,.055,.016);return n.name="right-thumb",Q(n,pt([[-.038,.021,.022,0],[.022,.057,.058,.007],[.079,.042,.046,.017],[.121,.038,.038,.033],[.14,.026,.026,.044],[.149,0,0,.049]],10),e),s=>{t.forEach((r,o)=>{r.rotation.z=(1.5-o)*.134*(1-s),r.rotation.x=.021+(1.374-o*.178)*s}),n.rotation.z=-1.055+.48*s,n.rotation.x=.24+.69*s}}function Mx(i,e){const t=Q(i,pt([[-.104,0,0,0],[-.087,.059,.055,0],[-.057,.079,.075,0],[.049,.079,.074,0],[.085,.06,.053,0],[.096,0,0,0]],12),e,.046);t.rotation.z=-.074;for(let s=0;s<4;s++){const r=Q(i,pt([[-.065,0,0,0],[-.052,.022,.025,0],[-.011,.025,.033,.005],[.026,.025,.03,0],[.054,.024,.024,-.027],[.069,.017,.02,-.054],[.071,0,0,-.074]],9),e,-.009,.067-s*.044,.057);r.rotation.z=Math.PI*.5-.053,r.scale.y=1-s*.045}const n=Q(i,pt([[-.036,0,0,0],[.007,.036,.032,0],[.07,.032,.035,.01],[.104,.028,.026,.007],[.119,0,0,.004]],10),e,.079,.066,.059);n.name="right-thumb",n.rotation.z=1.98}const Td=i=>i==="shield"||i==="slap";function Ad(i,e){const{x:t,z:n}=i.rotation,s=Math.hypot(Math.sin(t),Math.cos(t)*Math.sin(n));i.position.y=Math.max(i.position.y,.91*i.scale.y*e*s)}function yx({stage:i,actor:e,target:t,white:n,continues:s}){const r=vx(e,n),{hand:o,silk:a,reach:l,dispose:c}=Sc(e,n,"pawn");Mx(o,a);const f=Xe(n?10372636:4400711),d=Xe(n?16760403:11059950,.3),u=Xe(n?6300947:1972275);Q(o,Gt([[0,-.139],[.053,-.122],[.047,-.075],[.04,.094],[.088,.416],[.104,.539],[.097,.589],[.054,.63],[0,.636]],10),f);for(const[_,y]of[[-.102,.051],[.087,.047],[.471,.102],[.565,.107]])Q(o,Gt([[y-.007,_-.021],[y,_-.012],[y,_+.01],[y-.006,_+.016]],10),_>.44?d:u);const h=Q(o,dt(cs(4,.25),.01,.003),vn(16770723),0,.511,.11),p=Or(i),v=bi(i),m=bi(i,6),g=ia[t.userData.type]*t.scale.y;return{duration:qs.shield,sample:.394,cues:[[.077,"step"],[.139,"clang"],[.293,"draw"],[.44,"swing"],[.529,"bonk"],[.644,"pop"],[.836,"step"],[.875,"step"],[.996,"step"]],pose(_){const y=ye(_,0,.147)*(1-ye(_,.218,.36)),x=ye(_,.217,.364)*(1-ye(_,.416,.504)),E=ye(_,.432,.552),b=Ft(_,.528,.646),M=ye(_,.405,.53)*(1-ye(_,.566,.713)),S=s?0:ye(_,.748,1),A=s?0:2*lt(_,.748,1),C=ye(_,.183,.309)*(1-ye(_,.667,.772)),L=lt(_,.637,.929),U=ye(_,.528,.582)*(1-ye(_,.604,.662)),I=Hn(lt(_,.36,.704))*(.178+.963*(g-.763));e.position.set((1.02+.071*x-.116*M)*(1-S),I+.022*y+.117*Math.abs(Math.sin(A*Math.PI)),0),e.rotation.set(-.072*x,-.37+.245*y+.161*x-.215*M,-.063*x+.065*M-.047*b),Ad(e,.267),e.userData.mood=_<.157?"brace":_<.53?"alert":_<.667?"shock":"happy",r.pose(y,C,b);const P=ye(_,.205,.367)*(1-ye(_,.614,.733)),G=ye(_,.419,.516)*(1-ye(_,.548,.629)),$=ye(_,.458,.528)*(1-ye(_,.557,.614)),W=e.position.y+.301+.266*P;o.position.set(Cn(e.position.x-.375-.042*P+.043*x,.504,G)+.054*b,Cn(W,g-.096,$)-.121*U+.067*b,.109-.208*x-.058*G+.165*b),o.rotation.set(-.077*x,-.049,.294-.835*x+1.013*E-1.298*ye(_,.557,.63)+.254*ye(_,.645,.752)),l(C,ye(_,.486,.528)*(1-ye(_,.556,.617))),h.scale.setScalar(.061*Ft(_,.278,.44)),t.userData.mood=_<.176?"idle":_<.469?"awe":_<.64?"brace":"shock",t.scale.y*=1-.646*U,t.scale.x*=1+.34*U,t.rotation.x=-.14*Ft(_,.214,.505),!s&&_>=.637&&wd(t,L,1.246,.795,1.5),p(lt(_,.529,.711),-.087,g,.18,.81),v(lt(_,.545,.748),0,0,.8),m(lt(_,.834,.955),1.02,0,.437);const ee=s?0:ye(_,.557,.77)*(1-ye(_,.821,.985));return{x:-.5+.38*ee+.5*S,y:.668+.122*x+.296*ee+.526*I-.034*Ft(_,.537,.58),width:2.38+1.07*ee,height:1.868+.79*ee+.69*I,pan:.122-.246*E,tilt:.216+.081*b}},dispose(){r.dispose(),c()}}}function Sx({stage:i,actor:e,target:t,white:n,face:s,continues:r}){const{hand:o,silk:a,reach:l,dispose:c}=Sc(e,n,"king"),f=xx(o,a),d=Or(i,16759630,18),u=bt(i),h=vn(16765532);for(let _=0;_<5;_++){const y=Jn*_/5;Q(u,dt(cs(5),.09,.009),h,.288*Math.cos(y),.046*Math.sin(2*y),.288*Math.sin(y)).scale.setScalar(.066)}const p=t.userData.type,v=ia[p]*t.scale.y+.091,m=ux[p]*t.scale.x,g=m+(p==="n"?.263:.287);return{duration:qs.slap,sample:.348,cues:[[.107,"draw"],[.297,"check"],[.438,"swing"],[.5,"slap"],[.607,"chime"],[.728,"fall"],[.99,"step"]],pose(_){const y=ye(_,.03,.184),x=Ft(_,.202,.481),E=ye(_,.441,.52),b=y*(1-ye(_,.728,.828)),M=lt(_,.509,.769),S=r?0:lt(_,.756,.905),A=r?0:ye(_,.804,1),C=ye(_,.396,.506)*(1-ye(_,.534,.692)),L=Ft(_,.5,.572);e.position.set((1.026+.058*x-.164*C)*(1-A),.127*Hn(A),0),e.rotation.set(-.09*Ft(_,0,.3),-.388+.264*x-.385*C,-.072*x+.126*C),Ad(e,.38),e.userData.mood=_<.539?"alert":_<.606?"wink":"happy";const U=ye(_,.528,.707),I=Ft(_,.502,.626),P=ye(_,.409,.514)*(1-U),G=.394+.091*y+.185*x-.138*U,$=ye(_,.457,.566),W=.063*Ft(_,.403,.508);o.position.set(Cn(e.position.x-.456-.051*y+.084*U,g,P)+W+.037*I,Cn(G,s-.073,C)-.054*I,.094-.226*x-.316*C+.486*$*(1-U));const ee=ye(_,.486,.573);o.rotation.set(.186-.195*I,.331-.271*x-.55*E+1.24*ee-.284*U,.334-.123*x+.728*E+.156*I-.337*U,"YXZ"),f(.72*(1-y)+.082*x+.122*I+.425*U),l(b),t.userData.mood=_<.168?"idle":_<.489?"awe":_<.547?"brace":"shock",t.rotation.x=-.146*Ft(_,.124,.508),t.rotation.z=-.233*L+.123*Math.sin(28*M)*Math.sin(Math.PI*M);const Y=1-Math.pow(1-Math.pow(M,1.54),2.8);t.rotation.y=-.431+Jn*2*Y+Jn*S;const te=.265*ye(_,.502,.557)*(r?1-ye(_,.611,.769):1);t.position.set(te+.805*S,.249*Hn(M)+.19*Hn(S),0),t.scale.multiplyScalar(1-ye(S,0,1)),t.visible=S<1,u.position.copy(t.position),u.position.y+=v,u.rotation.y=M*Jn,u.scale.setScalar(ye(_,.538,.609)*(1-ye(_,.762,.841))),d(lt(_,.5,.64),-m,s,.156,.75);const se=ye(_,.47,.628)*(1-ye(_,.828,.973));return{x:-.494+.286*ye(_,.436,.671)+.208*A,y:.705+.128*se-.029*L,width:2.387+.551*se,height:1.936+.34*se,pan:-.082+.223*y-.24*E,tilt:.166+.145*M}},dispose:c}}function bx({stage:i,actor:e,target:t,white:n}){const s=e.getObjectByName("lanyard"),r=e.getObjectByName("whistle"),o=vn(16764484),a=vn(16775629),l=[0,1,2,3].map(h=>{const p=Q(i,new In(.144,.012,6,16,1.94),h%2?a:o);return p.rotation.z=-.97,p.castShadow=!1,p}),c=bi(i),f=bi(i),d=eu(i,n),u=eu(i,!n);return{duration:qs.whistle,sample:.287,cues:[[.138,"cuffs"],[.211,"referee"],[.34,"referee"],[.47,"pop"],[.54,"step"],[.588,"step"],[.65,"step"],[.72,"step"],[.788,"step"],[.852,"step"],[.976,"step"]],pose(h){const p=ye(h,.02,.187)*(1-ye(h,.398,.531)),v=Ft(h,.21,.31)+Ft(h,.339,.451),m=lt(h,.487,.884),g=lt(h,.456,.984),_=g*4,y=m*m*2.1,x=Hn(lt(h,.329,.487)),E=ye(h,.408,.483)*(1-ye(h,.901,.993)),b=-1.041*(1-g)+.039*v,M=d(E,b,0,_,.263,1.39);e.position.set(b,M+.021*v,0),e.rotation.set(-.084*p+.185*v,.449+.155*v+.277*g,-.062*Math.sin(_*Math.PI)),e.userData.mood=h<.199?"alert":h<.414?"brace":h<.779?"alert":h<.848?"wink":"happy",s.position.set(0,.42+.153*p,.165+.072*p),s.rotation.z=.087*Math.sin(_*Math.PI),r.rotation.x=.48-.997*p,r.scale.setScalar(1+.377*p),t.userData.mood=h<.18?"idle":h<.368?"shock":h<.48?"awe":"check";const S=1-ye(m,.718,1),A=u(ye(h,.425,.488)*S,y-.062*x,0,m*7,.6*m,1.55,.316*x);t.position.set(y-.062*x,.316*x+A,0),t.rotation.set(-.163*x,-.419+2.104*ye(h,.396,.532)-1.748*Ft(h,.561,.726),.144*x-.198*ye(m,0,.297)+.075*Math.sin(m*Math.PI*7)),t.scale.multiplyScalar(S),t.visible=m<1,l.forEach((L,U)=>{const I=.205+Math.floor(U/2)*.128+U%2*.038,P=lt(h,I,I+.153);L.position.set(-.766+.488*P,.477+.056*P,.219),L.scale.setScalar(.12+1.17*Math.sin(P*Math.PI)),L.visible=P>0&&P<1}),c(lt(h,.476,.659),0,0,.596),f(lt(h,.669,.864),.51,.01,.546);const C=ye(h,.527,.816)*(1-ye(h,.819,1));return{x:-.518+.52*g+.667*C,y:.654-.043*p+.063*x+.076*E,width:2.443+.52*C,height:1.891+.268*x,pan:.138-.257*g,tilt:.185+.11*g}},dispose(){s.position.set(0,.42,.165),s.rotation.z=0,r.rotation.x=.48,r.scale.setScalar(1)}}}function Ex({stage:i,actor:e,target:t,white:n,face:s}){const r=cx(i,n),o=bi(i),a=Or(i),l=bi(i),c=bi(i,7),f=Array.from({length:10},()=>{const d=vn(16773081);d.transparent=!0,d.depthWrite=!1;const u=Q(i,new Ir(.052,0),d);return u.castShadow=!1,{mesh:u,smoke:d}});return{duration:qs.charge,sample:.373,cues:[[.048,"clang"],[.16,"step"],[.219,"snort"],[.26,"step"],[.364,"step"],[.435,"swing"],[.523,"slam"],[.55,"bonk"],[.808,"step"],[.926,"step"]],pose(d){const u=ye(d,0,.147)*(1-ye(d,.719,.901)),h=ye(d,.038,.238)*(1-ye(d,.4,.52)),p=lt(d,.373,.532),v=p*p,m=Ft(d,.521,.69),g=lt(d,.523,.943),_=lt(d,.55,.92),y=Ft(d,.105,.161)+Ft(d,.206,.26)+Ft(d,.304,.368),x=-1.047-.262*h+.554*v+.493*ye(_,0,1);e.position.set(x,.054*y+.128*m,0),e.rotation.set(0,.48+.64*h+.628*Ft(d,.372,.61),-.083*h-.136*v+.226*m+.136*_),e.userData.mood=d<.508?"alert":d<.599?"brace":"happy",r.position.copy(e.position),r.position.y+=.001,r.rotation.copy(e.rotation),r.scale.setScalar(.92*u),f.forEach(({mesh:b,smoke:M},S)=>{const A=lt(d,.219+S%5*.021,.39+S%5*.021);b.position.set(x+.221+.372*A,.311-.093*Hn(A)+.113*A*A,(S<5?-1:1)*(.043+.287*A)),M.opacity=.69*(1-A),b.scale.setScalar(.2+1.35*A),b.visible=A>0&&A<1}),t.userData.mood=d<.103?"idle":d<.376?"awe":d<.545?"brace":"shock",t.rotation.x=-.136*h,d>=.523&&wd(t,g,1.87,.939,2.5),o(lt(d,.336,.596),-1.43,0,.918),a(lt(d,.519,.724),-.124,Math.max(.572,s),.19),l(lt(d,.619,.957),-.444,-.049,.81),c(lt(d,.808,.954),1.54,.06,.65);const E=ye(d,.455,.707)*(1-ye(d,.817,1));return{x:-.52-.101*h+1.133*ye(d,.431,.744)-.613*ye(d,.814,1),y:.669-.109*h+.38*Hn(g)+.046*m,width:2.578+1.176*E,height:1.873+1.16*Hn(g),pan:.183-.182*v-.063*g,tilt:.131+.142*g}}}}function wx({stage:i,actor:e,target:t,white:n}){const s=bd(e,n),r=bi(i),o=bi(i),a=Or(i),l=Ed(i,n?16767892:10338303);return{duration:qs.gallop,sample:.522,cues:[[.064,"step"],[.208,"hoof"],[.303,"hoof"],[.389,"hoof"],[.444,"swing"],[.648,"slam"],[.717,"hoof"],[.792,"hoof"],[.903,"chime"]],pose(c){const f=ye(c,.016,.196)*(1-ye(c,.78,.953)),d=lt(c,.167,.432),u=lt(c,.432,.658),h=Hn(u),p=d*2.06+u*.43+lt(c,.658,.862)*1.33,v=lt(c,.66,.934),m=Ft(c,.654,.715),g=lt(c,.188,.95),_=Ft(c,.042,.254),y=-2.095+.84*d+.983*u+.272*ye(v,0,1),x=s.pose(f,p,h,Cn(.106,.06,u));e.position.set(y,x+1.234*h+.079*_-.027*m,0),e.rotation.set(0,.644+.683*f+.157*d-.692*v,.218*_+.202*Math.sin(u*Jn)-.087*m),e.userData.mood=c<.629?"alert":c<.71?"brace":"happy",t.userData.mood=c<.16?"idle":c<.349?"shock":c<.548?"awe":"brace",t.rotation.x=-.158*Ft(c,.262,.57);const E=ye(c,.606,.656);return t.scale.y*=1-.94*E,t.scale.x*=1+.33*E,t.visible=c<.658,r(lt(c,.363,.586),-1.416,-.074,.796),o(lt(c,.646,.903),-.132,0,1.23),a(lt(c,.638,.806),0,.167,.167),l(lt(c,.65,.847),1.054),{x:-1.336+1.129*ye(c,.213,.682)+.207*v,y:.791+.527*h-.07*m,width:4.209-1.653*g,height:2.095+1.168*h,pan:.061+.242*d-.337*v,tilt:.21-.127*h+.113*m}},dispose:s.dispose}}function Tx(i,e,t,n,s,r,o=!1){const a=e.scale.x,l=t.scale.x,c=Sd[t.userData.type][0]*l,f={actor:e,target:t,stage:n,white:s,face:c,continues:o},d=i==="judgement"?gx(n,e,t,s,c):{shield:yx,whistle:bx,charge:Ex,gallop:wx,slap:Sx}[i](f);n.scale.x=r;const u=o?i==="shield"?Kh.shield:Kh.slap:1,h=d.cues.filter(([p])=>!o||p<.63).map(([p,v])=>[p/u,v]);return{...d,cues:h,duration:d.duration*u,pose(p){const v=p*u;e.scale.setScalar(a),t.scale.setScalar(l),e.rotation.set(0,.478,0,"ZXY"),t.rotation.set(0,-.431,0,"ZXY"),t.position.set(0,0,0),t.visible=!0;const m=d.pose(v);for(const g of[e,t])g===e&&Td(i)||(g.position.x*=r,g.rotation.y*=r,g.rotation.z*=r);return m.x*=r,m.pan*=r,m}}}const Ax=new O(0,1,0);function Za(i){const e=new O(0,0,1).applyQuaternion(i.quaternion);return Math.atan2(e.x,e.z)}function su(i,e,t,n,s,r,o,a,l=!1){const c=t.parent,f=bt(r);f.position.copy(n.position).setY(.11);const u=f.position.clone().sub(t.position).setY(0).normalize().clone().cross(Ax),h=o.position.clone().sub(f.position).setY(0).normalize(),p=Td(i)||u.dot(h)<0?-1:1;u.multiplyScalar(p),f.rotation.y=Math.atan2(u.x,u.z);const v=bt(f);f.updateWorldMatrix(!0,!1);const m=[];for(const Z of s){if(Z===t||Z===n)continue;const V=f.worldToLocal(Z.position.clone()),de=V.x*p,ve=de>(i==="gallop"?-2.91:-1.85)&&de<2.45&&V.z>-.48&&V.z<3.31;(ve||V.length()<3.54)&&m.push({model:Z,inside:ve,mood:Z.userData.mood,y:Z.position.y,yaw:Z.rotation.y,look:Math.atan2(f.position.x-Z.position.x,f.position.z-Z.position.z),delay:(Math.abs(de)*.025+Math.abs(V.z)*.015)%.13})}f.attach(t),f.attach(n);const g=Za(t),_=Za(n),y=t.position.clone(),x=n.position.clone(),E=Tx(i,t,n,v,e,p,l),b=new O,M=new O,S=Z=>{b.set(Z.x,Z.y,0).applyQuaternion(f.quaternion).add(f.position);const de=Math.max(Z.height,Z.width/o.aspect)/(2*Math.tan(o.fov*Math.PI/360));return M.set(Z.pan,Z.tilt,1).setLength(de).applyQuaternion(f.quaternion),{center:b,arm:M}},A=new ea(e?16767916:12768767,0,4.6,1.8);A.position.set(-.6*p,1.65,1.66),f.add(A);function C(Z){A.intensity=.68*Z;for(const{model:V,y:de,mood:ve,inside:De,look:ge,yaw:Ue}of m)De&&(V.position.y=de-1.6*Z,V.visible=Z<.999),V.rotation.y=An(Ue,ge,Z),V.userData.mood=Z>.5?"alert":ve}const L=S(E.pose(0)),U=t.position.clone(),I=t.rotation.y,P=n.rotation.y,G=U.distanceTo(y);function $(Z){const V=ye(Z,0,.98);C(ye(Z,.15,.87)),t.position.lerpVectors(y,U,V),t.position.y+=Math.min(.29,G*.16)*Math.abs(Math.sin(V*Math.PI)),t.rotation.y=An(g,I,V),n.position.lerpVectors(x,new O,V),n.rotation.y=An(_,P,V)}$(0);const W=i==="shield"?"bonk":i==="slap"?"slap":void 0,ee=E.cues.find(([,Z])=>Z===W)?.[0]??{whistle:.24,charge:.523,gallop:.651,judgement:.711,shield:.529,slap:.5}[i];function Y(Z){const V=E.pose(Z);for(const{model:De,delay:ge,inside:Ue}of m){if(Ue)continue;const ct=Z-ge,He=i==="judgement"||i==="gallop";De.userData.mood=ct>ee+.205?"wink":ct>ee?"shock":He&&ct>.207?"awe":ct>.09?"alert":"idle"}const{center:de,arm:ve}=S(V);return o.position.copy(de).add(ve),o.lookAt(de),{center:de,arm:ve}}let te=!1;function se(Z=!1){te||(te=!0,E.dispose?.(),c.attach(t),Z?c.attach(n):n.removeFromParent(),ts(f))}function _e(){se(),C(0)}return{act:E,start:L,enter:$,pose:Y,detach:se,finish:_e,heading:()=>Za(t),returnView(Z){a||C(1-ye(Z,.18,.84))}}}const Cr="abcdefgh";function ji(i){const e=Cr.indexOf(i[0]??""),t=Number(i[1]);if(e<0||t<1||t>8)throw new Error(`Некоректне поле: ${i}`);return{x:e-3.5,z:4.5-t}}function Cx(i,e){const t=Math.floor(i+4),n=8-Math.floor(e+4);return t<0||t>7||n<1||n>8?null:`${Cr[t]}${n}`}function Ja(i){const e=Cr.indexOf(i[0]??""),t=Number(i[1]);return(e+t)%2===0}const es={light:13084539,dark:5402216,frame:4796457,brass:13473361,sky:8887980};class Rx{constructor(e,t){this.mount=e,this.audio=t,this.renderer=new z1({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,innerWidth<700?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=cr,this.renderer.outputColorSpace=yn,this.renderer.toneMapping=jl,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.id="chess-canvas",this.renderer.domElement.tabIndex=0,this.renderer.domElement.setAttribute("aria-label",N("3D chessboard. Select a piece, then a destination square.")),e.append(this.renderer.domElement),this.controls=new Y1(this.camera,this.renderer.domElement),this.controls.addEventListener("change",this.invalidate),this.controls.enableDamping=!0,this.controls.enablePan=!1,this.controls.minDistance=9,this.controls.maxDistance=60,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.mouseButtons.LEFT=Bi.PAN,this.controls.mouseButtons.RIGHT=Bi.ROTATE,this.camera.position.set(7.7,9.5,10.4),this.controls.target.set(0,.25,0),this.scene.add(this.root,this.decor,this.effects),this.createEnvironment(),this.createBoard(),this.bindInput(),this.resize(),this.resetCamera(),new ResizeObserver(()=>this.resize()).observe(e),this.animate()}mount;audio;scene=new W0;camera=new Bn(36,1,.3,80);renderer;controls;raycaster=new Gp;pointer=new fe;boardMeshes=new Map;pieces=new Map;actors=new Map;pool=new Map;idle=0;positionSince=0;celebration=0;checked=null;cinema=!1;motion="full";reactions=!0;drama=!0;danger=new Map;checkFrom=0;finales=!0;skipping=!1;setCinemaStop(e){this.cinema&&(this.skipping=e,e&&this.advance?.(performance.now()))}get motionOff(){return!this.cinema&&(this.motion==="off"||this.reduced.matches)}get fullScenes(){return this.cinema||!this.motionOff&&this.motion!=="moves"}skip(){!this.cinema&&this.filming&&(this.skipping=!0,this.advance?.(performance.now()))}frameWriter;still;stillDuel;replaying=!1;get studio(){return this.cinema&&!this.replaying}filmSize;onFrame;setFilmSize(e){this.filmSize=e,this.canvas.style.objectFit=e?"contain":"",this.resize()}get canvas(){return this.renderer.domElement}snapshot(){const e=document.createElement("canvas");return e.width=this.canvas.width,e.height=this.canvas.height,this.renderer.render(this.scene,this.camera),e.getContext("2d").drawImage(this.canvas,0,0),e}root=new Pt;decor=new Pt;effects=new Pt;skies={sunset:Jh(!1),blue:Jh(!0)};look=new O;animationFrame=0;covered;dirty=!0;invalidate=()=>{this.dirty=!0};playerColor="w";handler=null;selected=null;legal=new Set;lastMove=null;onSelect(e){this.handler=e}setPlayerColor(e){this.playerColor=e,this.resetCamera()}createEnvironment(){this.scene.background=this.skies.sunset,this.scene.fog=new fr(8887980,18,45);const e=new Sh(12114943,1.66);e.position.set(4,6,-5),this.scene.add(e);const t=new kp(12178396,2502971,1.65);this.scene.add(t);const n=new Sh(16763277,3.2);n.position.set(-7,12,8),n.castShadow=!0,n.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048),n.shadow.camera.left=-7,n.shadow.camera.right=7,n.shadow.camera.top=7,n.shadow.camera.bottom=-7,n.shadow.camera.near=2,n.shadow.camera.far=28,n.shadow.bias=-45e-5,n.shadow.normalBias=.025,this.scene.add(n);const s=new it(new Zt(10.08,.55,10.08),new gn({color:5858923,roughness:.92}));s.position.y=-.55,s.receiveShadow=!0,this.decor.add(s)}createBoard(){X1(this.root);const e=new gn({color:es.frame,roughness:.62}),t=new gn({color:es.brass,roughness:.3,metalness:.85}),n=new it(new Zt(9.25,.38,9.25),e);n.position.y=-.23,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);for(let r=0;r<4;r++){const o=new Pt;o.rotation.y=r*Math.PI/2,this.root.add(o);const a=Xe(14461026,.32);for(const c of[4.23,4.52])Wi(o,a,.012,[-c,.001,c],[0,.001,c],[c,.001,c]);const l=new it(dt([[-.16,0],[0,.16],[.16,0],[0,-.16]],.018,.006),a);l.rotation.x=-Math.PI/2,l.position.set(4.375,.008,4.375),o.add(l)}const s=new it(new Zt(8.36,.07,8.36),t);s.position.y=.002,s.receiveShadow=!0,this.root.add(s);for(let r=0;r<8;r+=1)for(let o=1;o<=8;o+=1){const a=`${Cr[r]}${o}`,l=new gn({color:Ja(a)?es.light:es.dark,roughness:Ja(a)?.58:.72,emissive:0}),c=new it(new Zt(.995,.11,.995),l),{x:f,z:d}=ji(a);c.position.set(f,.055,d),c.receiveShadow=!0,c.userData.square=a,this.boardMeshes.set(a,c),this.root.add(c)}}sync(e){this.invalidate(),this.stillDuel?.(),this.stillDuel=void 0,this.still&&(ts(this.still),this.still=void 0),this.effects.clear();for(const n of this.pieces.values()){n.removeFromParent();const s=this.pool.get(n.userData.key)??[];s.push(n),this.pool.set(n.userData.key,s)}this.pieces.clear(),this.checked=null,this.danger.clear(),this.positionSince=this.idle=performance.now();const t=e.inCheck();for(let n=0;n<8;n+=1)for(let s=1;s<=8;s+=1){const r=`${Cr[n]}${s}`,o=e.get(r);if(!o)continue;const a=o.color+o.type,l=this.pool.get(a)?.pop()??tu(o.type,o.color);if(this.actors.has(l)||this.actors.set(l,dx(l,o.type,n+s*8)),l.scale.setScalar(.92),l.visible=!0,l.userData.key=a,l.userData.mood=null,t&&o.type==="k"&&o.color===e.turn()){this.checked=r;const d=e.attackers(r,o.color==="w"?"b":"w")[0];d&&(this.checkFrom=this.bearing(r,d))}const{x:c,z:f}=ji(r);l.position.set(c,.11,f),l.rotation.set(0,nr(c,f),0,"XYZ"),l.userData.square=r,l.userData.type=o.type,l.traverse(d=>{d.userData.pieceRoot=l}),this.pieces.set(r,l),this.root.add(l)}}createPiece(e,t){return tu(e,t)}bearing(e,t){const n=ji(e),s=ji(t);return Math.atan2(s.x-n.x,s.z-n.z)}noticeThreats(e){if(!this.drama||this.motionOff)return;const t=e.turn(),n=t==="w"?"b":"w";for(const[s,r]of this.pieces){if(r.userData.color!==t||r.userData.type==="k")continue;const o=e.attackers(s,n)[0];o&&this.danger.set(s,this.bearing(s,o))}}emote(e){const t=!this.filming&&!this.advance&&!this.cinema&&!this.frameWriter,n=(e-this.positionSince)/1e3,s=(e-this.idle)/1e3,r=this.motionOff||t&&!this.reactions||this.cinema&&!this.advance&&!this.filming&&!this.frameWriter?0:e/1e3;let o=0;const a=this.pieces.size;for(const[l,c]of this.pieces){if(!c.parent||!c.visible)continue;const f=o++,d=this.actors.get(c);if(!t){d?.(r,c.userData.mood??"idle");continue}const u=nr(c.position.x,c.position.z);let h=u,p=0,v=0,m=0,g=0,_="idle";const y=this.drama&&!this.motionOff?this.danger.get(l):void 0,x=r?gf(s,f,a):0;if(this.checked===l&&r){_="check";const E=Math.sin(n*6)*.38;m=Math.sin(n*6+.68),h=An(u,this.checkFrom,$e.smoothstep(n,0,.35))+E,v=.04*Math.sin(n*24)}else if(this.selected===l)_="alert";else if(this.legal.has(l))_="shock";else if(y!==void 0&&n<2.8){_="wary";const E=$e.smoothstep(n,.12,.66)*(1-$e.smoothstep(n,2,2.8));h=An(u,y,E),m=Math.sin(y-h)*Math.min(1,n*9),p=-.084*E}else if(r&&this.lastMove?.[1]===l&&e<this.celebration)_="happy",g=.084*Math.abs(Math.sin((this.celebration-e)*.009));else if(x>0){const E=c.userData.type;E==="n"?p=x*(.14+.07*Math.sin(s*13)):E==="p"?(p=-x*.15,x>.25&&(_="yawn")):E==="r"||E==="b"?(h+=x*(f%2?-.69:.69),v=.06*x):(p=x*.16,x>.4&&(_="sleep"))}d?.(r,_,m),c.rotation.set(p,h,v,"YXZ"),c.position.y=.11+g+Math.abs(p)*.22}}async disbelief(e,t=!0){const n=this.pieces.get(e);if(!n||!this.cinema&&(!this.fullScenes||!this.drama))return;const s=n.position.clone(),r=n.rotation.clone(),o=s.clone().add(new O(0,.66,0)),a=this.direction().setY(.33).normalize(),l=a.clone().multiplyScalar(Math.max(2.42,1.63/this.camera.aspect)),c=Math.atan2(a.x,a.z),f=this.studio?c-1.28:r.y,d=new Map;for(const _ of this.pieces.values()){const y=_.position.clone().sub(s),x=y.x*a.x+y.z*a.z,E=Math.abs(y.x*a.z-y.z*a.x);x>.2&&x<l.length()+.5&&E<.72&&d.set(_,_.position.y)}const u=_=>d.forEach((y,x)=>{x.position.y=y-1.65*_}),h=[...this.pieces.values()].find(_=>_.userData.type==="p"&&_.userData.color===n.userData.color&&!d.has(_)&&_.position.distanceTo(s)<1.45),p=h?.getObjectByName("shield"),v=p&&h?{position:p.position.clone(),rotation:p.rotation.clone(),yaw:h.rotation.y}:void 0,m=(_,y)=>{if(!h||!p||!v)return;const x=this.bearing(h.userData.square,e),E=An(c,x,.34);h.rotation.y=An(v.yaw,E,_),h.userData.mood=y>.6?"brace":_>.1?"shock":null,p.position.copy(v.position),p.position.x-=.167*y,p.position.y+=.326*y,p.position.z+=.116*y+.084*Math.sin(y*Math.PI),p.rotation.copy(v.rotation),p.rotation.y-=.46*y,p.rotation.z+=.17*y},g=_=>{m($e.smoothstep(_,0,.24),$e.smoothstep(_,.39,.57));const y=$e.smoothstep(_,.12,.48),x=$e.smoothstep(_,.64,.78),E=Math.sin((_-.72)*31)*Math.sin(Math.PI*$e.clamp((_-.72)/.28,0,1));n.rotation.set(-.19*y+.14*x,An(f,c,y)+.115*E,-.075*y,"YXZ"),n.position.y=s.y+.049*y-.031*x,n.userData.mood=_<.18?"shock":_<.29?"brace":_<.66?"judge":_<.74?"sleep":"judge"};if(this.studio&&(this.controls.minDistance=1,this.controls.minPolarAngle=.14,this.controls.maxPolarAngle=1.6,this.controls.target.copy(o),this.view(o,l),this.controls.update(),g(t?0:.58),!t)){this.stillDuel=()=>m(0,0);return}try{await this.film(async()=>{const _=this.dolly(this.controls.target,o,o.clone().add(l));await this.tween(this.studio?2850:2170,y=>{const x=$e.smoothstep(y,0,.34);u($e.smoothstep(y,.04,.24)),_(x),g(y)},[[.05,"pop"],[.668,"sigh"]])},_=>{u(1-_),m(1-_,1-_),n.rotation.y=An(c,r.y,_),n.rotation.x=-.05*(1-_),n.rotation.z=-.075*(1-_),n.position.y=s.y+.018*(1-_)},o)}finally{u(0),m(0,0),this.studio||(n.rotation.copy(r),n.position.copy(s),n.userData.mood=null)}}async replay(e,t=!0){const{move:n,kind:s,queen:r}=e;this.replaying=!0;try{if(this.resetCamera(),this.sync(new ri(n.before)),this.setHighlights(n.from,[n.to],null),!t||(await this.tween(460,()=>{}),this.skipping))return;if(this.setHighlights(null,[],null),e.exit)await this.animateCapture(n.from,n.to,n.color,n.isEnPassant(),e.exit);else{if(n.captured){const o=this.pieces.get(n.isEnPassant()?`${n.to[0]}${n.from[1]}`:n.to);o&&(o.visible=!1)}await this.animateMove(n.from,n.to)}if(this.skipping)return;if(this.sync(new ri(n.after)),this.setHighlights(null,[],[n.from,n.to]),this.audio.play(n.captured?"capture":/[+#]$/.test(n.san)?"check":"move"),r&&await this.disbelief(r),s==="court"||s==="throne"){if(await this.tween(440,()=>{}),this.skipping)return;await this.playVictory(n.color)}await this.tween(730,()=>{})}finally{this.replaying=!1}}preview(e,t,n,s=!0){const r=new ri;if(e==="disbelief")return r.clear(),r.put({type:"q",color:t},"e4"),r.put({type:"p",color:t},t==="w"?"d4":"f4"),this.sync(r),this.setHighlights(null,[],null),this.disbelief("e4",s);const o=t==="w"?"f6":"f2",a=Object.keys(Is).find(d=>Is[d]===e),l=e==="gallop"?t==="w"?"d3":"d7":e==="shield"||e==="whistle"?t==="w"?"d4":"d6":"e4";if(e!=="court"&&e!=="throne"&&(r.clear(),r.put({type:a??(e==="jump"?"n":e==="move"?"p":e==="emotions"?n:"r"),color:t},l),e!=="jump"&&e!=="move"&&e!=="emotions"&&r.put({type:n,color:t==="w"?"b":"w"},"e5")),this.sync(r),this.setHighlights(null,[],null),e==="jump"){const{x:d,z:u}=ji(o);if(this.trackKnight(.5,.5,d,u,0,0),!s)return Promise.resolve()}const c=Math.min(1,this.camera.aspect),f=this.direction();for(const d of this.pieces.values())(e==="emotions"||e!=="court"&&e!=="throne"&&e!=="move"&&e!=="jump")&&(d.rotation.y=Math.atan2(f.x,f.z)+(d.userData.type==="n"?.59:0));if(!s){if(e==="court"||e==="throne")return Promise.resolve();const d=this.pieces.get("e5"),u=this.direction();if(d&&Fo(e)){const h=su(e,t==="w",this.pieces.get(l),d,this.pieces.values(),this.effects,this.camera,!0);this.stillDuel=h.finish;const{center:p}=h.pose(h.act.sample);return this.controls.minDistance=1.1,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=1.68,this.controls.target.copy(p),this.controls.update(),Promise.resolve()}if(d&&fu.includes(e)){const h=this.still=new Pt;h.position.copy(d.position),h.rotation.y=Math.atan2(u.x,u.z),this.effects.add(h);const p={ufo:.41,piano:.331,balloon:.38,magic:.7,whale:.49};Yh(e,h,d).pose(p[e]),d.userData.mood="shock",this.controls.target.set(.5,e==="balloon"?1.64:1.28,-.5),u.y=.38}else this.controls.target.set(.5,.71,e==="emotions"?.5:0);return this.controls.minDistance=2.5,this.camera.position.copy(this.controls.target).add(u.setLength((e==="emotions"?3.2:6)/c)),this.controls.update(),Promise.resolve()}if(e==="emotions"){const d=this.pieces.get("e4"),u=["idle","alert","shock","check","happy","sleep","awe"];return this.tween(6300,h=>{const p=h*u.length,v=u[Math.min(u.length-1,Math.floor(p))];d.userData.mood=v,d.rotation.order="YXZ",d.rotation.x=-.19*$e.smoothstep(p,5.91,6.32),d.rotation.z=v==="check"?.09*Math.sin(h*152):v==="sleep"?.16*Math.sin(h*13):0,d.position.y=.11+(v==="happy"?.21*Math.abs(Math.sin(p*Math.PI*2)):0)},[[.15,"step"],[.29,"pop"],[.43,"check"],[.58,"chime"],[.72,"sigh"],[.855,"choir"]])}return e==="court"||e==="throne"?this.playVictory(e==="court"?"w":"b"):e==="jump"||e==="move"?this.animateMove("e4",e==="jump"?o:t==="w"?"e5":"e3").then(()=>this.audio.play("move")):this.animateCapture(l,"e5",t,!1,e)}createAbsurdWeapon(e){const t=new Pt;if(e==="w"){const n=new gn({color:10048306,roughness:.82}),s=new it(new fc(.09,.72,4,7),n);s.position.y=.36;const r=new it(new an(.15,0),n);r.position.y=.78,t.add(s,r),t.userData.kind="club"}else{const n=new gn({color:1514272,metalness:.75,roughness:.3}),s=new it(new Zt(.13,.13,.48),n);s.position.z=.17;const r=new it(new Zt(.12,.28,.16),n);r.position.set(0,-.16,0),r.rotation.x=-.3;const o=new it(new Zt(.14,.14,.045),new gn({color:15306294,emissive:5906688}));o.position.z=.43;const a=new it(new Zt(.04,.05,.08),n);a.position.set(0,.09,.16);const l=new it(new Ps(.18,.42,7),new on({color:16766044,transparent:!0,opacity:.9}));l.position.z=.67,l.rotation.x=Math.PI/2,l.scale.setScalar(.001),l.userData.flash=!0,t.add(s,r,o,a,l),t.userData.kind="pistol"}return t.traverse(n=>{n instanceof it&&(n.castShadow=!0)}),t}setHighlights(e,t,n){n&&n!==this.lastMove&&(this.celebration=performance.now()+1050),this.idle=performance.now(),this.invalidate(),this.selected=e,this.legal=new Set(t),n!==void 0&&(this.lastMove=n);for(const[s,r]of this.boardMeshes){const o=r.material;if(o.color.setHex(Ja(s)?es.light:es.dark),o.emissive.setHex(0),this.lastMove?.includes(s)&&o.emissive.setHex(3942934),this.legal.has(s)){const a=this.pieces.has(s)||e&&this.pieces.get(e)?.userData.type==="p"&&e[0]!==s[0];o.color.setHex(a?11818058:4364131),o.emissive.setHex(a?4199696:733212)}s===this.selected&&(o.color.setHex(12749625),o.emissive.setHex(4270344))}}advance;restoreView;reduced=matchMedia("(prefers-reduced-motion: reduce)");get filming(){return!!this.restoreView}direction(){const e=this.camera.position.clone().sub(this.controls.target);return e.y=0,e.normalize().setY(.94).normalize()}async film(e,t,n){const s=this.camera.position.clone(),r=this.controls.target.clone(),o=this.camera.quaternion.clone();this.controls.enabled=!1,this.restoreView=()=>{this.camera.position.copy(s),this.camera.quaternion.copy(o),this.controls.enabled=!0,this.restoreView=void 0};try{const a=await e();if(n&&this.studio)return s.copy(this.camera.position),o.copy(this.camera.quaternion),r.copy(n),a;const l=this.camera.position.clone(),c=this.camera.quaternion.clone(),f=n&&this.dolly(n,r,s);return await this.tween(740,d=>{const u=d*d*(3-2*d);f?f(u):(this.camera.position.lerpVectors(l,s,u),this.camera.quaternion.slerpQuaternions(c,o,u)),t?.(u)}),a}finally{this.controls.target.copy(r),this.cinema||(this.skipping=!1),this.restoreView()}}view(e,t){this.camera.position.copy(e).add(t),this.camera.lookAt(e)}dolly(e,t,n){const s=new O,r=new O,o=new $o().setFromVector3(s.subVectors(this.camera.position,e)),a=new $o().setFromVector3(s.subVectors(n,t));return l=>{r.lerpVectors(e,t,l),s.setFromSphericalCoords(o.radius*Math.pow(a.radius/o.radius,l),$e.lerp(o.phi,a.phi,l),An(o.theta,a.theta,l)),this.view(r,s)}}async approach(e,t,n,s){const r=this.camera.position.clone(),o=this.camera.quaternion.clone(),a=e.clone().add(t),l=new Gn().setFromRotationMatrix(new It().lookAt(a,e,this.camera.up));await this.tween(n,c=>{const f=c*c*(3-2*c);s?.(f),this.camera.position.lerpVectors(r,a,f),this.camera.quaternion.slerpQuaternions(o,l,f)})}trackKnight(e,t,n,s,r,o){const a=new O(n-e,0,s-t).normalize(),l=new O(-a.z,0,a.x),c=.22+.58*r;this.controls.minDistance=2,this.controls.maxPolarAngle=1.62,this.controls.target.set($e.lerp(e,n,c),.843+.89*o,$e.lerp(t,s,c));const f=Math.max(2.377+1.123*o,3.8/this.camera.aspect),d=l.addScaledVector(a,.26-.23*r).setY(.228+.104*r).setLength(f/.701);this.camera.position.copy(this.controls.target).add(d),this.controls.update()}async animateMove(e,t){const n=this.pieces.get(e);if(!n||this.motionOff)return;const s=n.position.clone(),r=ji(t);if(n.userData.type==="n"&&!this.filming){const c=bd(n,n.userData.key[0]==="w"),f=n.rotation.y,d=Math.atan2(r.x-s.x,r.z-s.z),u=nr(r.x,r.z),h=$e.smoothstep;try{await this.tween(this.studio?1640:1120,p=>{const v=h(p,.071,.902),m=$e.clamp((p-.206)/.522,0,1),g=4*m*(1-m);this.studio&&this.trackKnight(s.x,s.z,r.x,r.z,v,g);const _=h(p,0,.165)*(1-h(p,.784,1)),y=c.pose(_,3.8*p,g),x=An(An(f,d,h(p,0,.185)),u,h(p,.765,1)),E=-.253*Math.sin(m*2*Math.PI)+.106*Math.sin(v*4*Math.PI)*(1-g);n.rotation.set(E,x,0,"YXZ"),n.position.set($e.lerp(s.x,r.x,v),.11+y+1.54*g,$e.lerp(s.z,r.z,v))},[[.06,"hoof"],[.174,"hoof"],[.246,"swing"],[.729,"hoof"],[.854,"hoof"]])}finally{c.dispose()}return}const o=n.rotation.y,a=nr(r.x,r.z)-o,l=Math.atan2(Math.sin(a),Math.cos(a));await this.tween(330,c=>{const f=c*c*(3-2*c);n.rotation.y=o+l*f,n.position.x=$e.lerp(s.x,r.x,f),n.position.z=$e.lerp(s.z,r.z,f),n.position.y=.11+Math.sin(Math.PI*c)*.3})}async animateCapture(e,t,n,s,r){const o=s?`${t[0]}${e[1]}`:t,a=this.pieces.get(o),l=this.pieces.get(e);if(!a||!l||this.motionOff)return null;if(!this.fullScenes)return await this.animateMove(e,t),null;if(a.userData.mood="idle",l.userData.mood="alert",Fo(r))return await this.signature(r,l,a,n,t,s),r;const c=l.userData.type;return r!=="pistol"&&(c==="p"||c==="k")?(await this.signature(Is[c],l,a,n,t,s,r),r):this.film(async()=>{const f=l.position.clone(),d=a.position.clone().setY(.85);if(n==="w"&&f.distanceTo(a.position)>1.05){const S=a.position.clone().add(f.clone().sub(a.position).setLength(1)),A=l.userData.type==="n";await this.tween(A?550:440,C=>{l.position.lerpVectors(f,S,$e.smoothstep(C,.12,.88)),l.position.y+=(A?1.8:.23)*Math.sin(Math.PI*C)})}const u=l.position.clone().lerp(d,.5).setY(.95),h=this.direction(),p=Math.min(1,this.camera.aspect),v=l.position.clone().sub(a.position),m=Math.abs(v.dot(new O(h.z,0,-h.x).normalize())),g=Math.abs(v.dot(h)),_=g*.5+Math.max((m*.5+.8)/p,g*.47+1)/.31,y=h.clone().multiplyScalar(5.4/p),x=l.rotation.y,E=(S,A)=>{const C=S.rotation.y,L=Math.atan2(h.x,h.z)+A*(S.userData.type==="n"?.72:.32)-C,U=Math.atan2(Math.sin(L),Math.cos(L));return I=>{S.rotation.y=C+U*I}},b=E(l,-1),M=E(a,1);if(await this.approach(u,h.clone().multiplyScalar(Math.max(5.4/p,_)),680,S=>{b(S),M(S)}),await this.animateAttack(e,o,n),await this.approach(d,y,390),r==="pistol"){const S=a.scale.x;await this.tween(390,A=>{a.userData.mood="brace",a.scale.setScalar(S*(1-A*A)),a.rotation.z=.62*A*A}),a.removeFromParent()}else await this.bonusExit(r,a,h,l);return l.userData.mood="happy",await this.approach(u,h.clone().multiplyScalar(Math.max(5.4/p,_)),530,S=>b(1-S)),l.rotation.y=x,await this.animateMove(e,t),r})}bonusExit(e,t,n,s){return e==="pterodactyl"?this.pterodactylAbduction(t,n,s):e==="police"?this.policeArrest(t,n,s):e==="trapdoor"?this.trapdoorExit(t):this.special(e,t,n,s)}async signature(e,t,n,s,r,o,a){const l=su(e,s==="w",t,n,this.pieces.values(),this.effects,this.camera,this.studio,!!a),{act:c,start:f}=l,d=new O,u=ji(r);let h=0;try{await this.film(async()=>{if(this.studio){l.enter(1),l.pose(0);const m=f.arm.clone();await this.tween(294,g=>{this.view(f.center,m.copy(f.arm).multiplyScalar(1+.071*(1-g)*(1-g)))})}else{const m=this.dolly(this.controls.target,f.center,f.center.clone().add(f.arm));await this.tween(720,g=>{const _=g*g*(3-2*g);l.enter(g),m(_)})}await this.tween(c.duration,l.pose,c.cues);const p=l.pose(1);if(d.copy(p.center),a){const m=p.arm.clone().setY(0).normalize().setY(.59).normalize();l.detach(!0),d.copy(n.position).setY(.85);const g=m.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));await this.approach(d,g,390),await this.bonusExit(a,n,m,t),t.userData.mood="happy",d.set(u.x,.78,u.z),await this.approach(d,g,292),await this.animateMove(t.userData.square,r),h=l.heading();return}if(this.studio){const m=p.arm.clone(),g=d.clone(),_=new O(u.x,e==="shield"?.56:.752,u.z),y=t.rotation.y,x=y<0?-.13:.13;await this.tween(558,E=>{const b=E*E*(3-2*E);d.lerpVectors(g,_,b),t.rotation.y=An(y,e==="gallop"?x*4:x,b),this.view(d,m.copy(p.arm).multiplyScalar(1-.15*b))});return}l.detach(),h=l.heading();const v=t.position.clone();o&&await this.tween(374,m=>{const g=m*m*(3-2*m);t.position.set($e.lerp(v.x,u.x,g),.11+Math.sin(Math.PI*m)*.192,$e.lerp(v.z,u.z,g))})},p=>{l.returnView(p),t.rotation.set(0,An(h,nr(u.x,u.z),$e.smoothstep(p,.12,.95)),0,"XYZ")},d)}finally{l.finish()}}async special(e,t,n,s){const r=new Pt;r.position.copy(t.position),r.rotation.y=Math.atan2(n.x,n.z),this.effects.add(r);try{const o=Yh(e,r,t),a=r.position.clone(),l=n.clone(),c=Math.min(1,this.camera.aspect),f={ufo:[.31,"wonder",.74,"shock","wink"],piano:[.32,"wonder",.49,"brace","shock"],balloon:[.33,"down",.69,"happy","wonder"],whale:[.38,"down",.78,"shock","brace"],magic:[.39,"alert",.56,"wink","happy"]},[d,u,h,p,v]=f[e];await this.tween(2850,m=>{s.userData.mood=m<d?u:m<h?p:v,t.userData.mood=m<d?u:m<h?"shock":"brace";const g=$e.smoothstep(m,0,.24),_={balloon:1.67,ufo:1.38,whale:1.1,piano:.79,magic:.72}[e],y={balloon:5.75,ufo:5.23,whale:5.32,piano:4.7,magic:3.85}[e];a.y=$e.lerp(.85,_,g),l.copy(n).setY(n.y-.38*g).normalize().multiplyScalar($e.lerp(5.4,y,g)/c),l.applyAxisAngle(new O(0,1,0),e==="piano"?.55*g:0),this.view(a,l),o.pose(m)},o.cues)}finally{ts(r),t.removeFromParent()}}async animateAttack(e,t,n){const s=this.pieces.get(e),r=this.pieces.get(t);if(!s||!r)return;const o=this.createAbsurdWeapon(n),a=o.children.find(y=>y.userData.flash),l=r.position.clone().sub(s.position).normalize(),c=new O(l.z,0,-l.x),f=c.clone();f.dot(this.direction())<0&&f.negate();const d=r.position.clone();d.y+=new os().setFromObject(r).getSize(new O).y*.82;const u=new it(new Ir(.14,0),new on({color:16764498,transparent:!0,opacity:0}));u.position.copy(d),this.effects.add(o,u);const h=n==="w",p=r.quaternion.clone(),v=r.rotation.clone(),m=new O,g=new O(0,1,0),_=$e.smoothstep;try{await this.tween(h?1150:1080,y=>{r.userData.mood=y<.28?"idle":y<.55?"shock":y<.73?"brace":"shock",s.userData.mood=h&&y>.54?y<.73?"brace":"wink":"alert";const x=_(y,0,.32),E=_(y,.79,1),b=x*(1-E),M=Math.sin(Math.PI*_(y,.59,.78));if(o.scale.setScalar(_(y,0,.18)*(1-_(y,.87,1))),o.position.copy(s.position).addScaledVector(f,.36+.09*Math.sin(x*Math.PI)),h){o.position.addScaledVector(l,(-.08+.36*_(y,.38,.59))*b),o.position.y=$e.lerp(.4,d.y+.14,b),m.subVectors(d,o.position).normalize();const S=_(y,.395,.6),A=.4-.92*_(y,.08,.39)+2.26*S-.94*_(y,.63,.95);m.y=0,m.normalize().multiplyScalar(Math.sin(A)).addScaledVector(g,Math.cos(A)),o.quaternion.setFromUnitVectors(g,m)}else o.position.y+=.27+.54*b+.13*Math.sin(b*Math.PI),o.position.addScaledVector(l,-.24+.32*b-.1*M),o.rotation.set(.95*(1-b)-.18*M,Math.atan2(l.x,l.z),-.42*(1-b),"YXZ"),a&&a.scale.setScalar(M);u.material.opacity=M,u.scale.setScalar(1+1.6*M),r.quaternion.setFromAxisAngle(c,.21*M).multiply(p)},h?[[.39,"swing"],[.59,"bonk"]]:[[.09,"draw"],[.59,"pop"]])}finally{r.rotation.copy(v),this.effects.remove(o,u);for(const y of[o,u])y.traverse(x=>{x instanceof it&&(x.geometry.dispose(),x.material.dispose())})}}createPterodactyl(){const e=new Pt,t=new gn({color:9326194,roughness:.72,side:Rn}),n=new it(new an(.27),t);n.scale.set(1,.86,2.7),n.castShadow=!0;const s=new it(new an(.24),t);s.position.set(0,.085,.77);const r=new it(new Ps(.145,.61,6),t);r.rotation.x=-1,r.position.set(0,.255,.53),e.add(n,s);const o=dt([[0,.29],[.67,.67],[1.35,.49],[2.28,-.38],[1.43,-.14],[1.04,-.31],[.82,-.18],[.46,-.39],[0,-.32]],.036,.009);o.rotateX(Math.PI/2);const a=new Pt;a.add(new it(o,t));for(const[u,h]of[[2.28,-.38],[1.04,-.31],[.46,-.39]])Wi(a,Xe(14983270),.025,[0,.04,.16],[.64,.046,.53],[u,.04,h]);const l=a.clone();l.scale.x=-1,e.add(a,l);const c=new it(new Ps(.12,.55,5),new gn({color:14988895}));c.position.z=1.25,c.rotation.x=Math.PI/2,e.add(c),c.position.set(0,.065,1.14),e.add(r);const f=new on({color:16770723}),d=new on({color:2495785});for(const u of[-1,1]){const h=new it(new bn(.073,8,6),f);h.position.set(.19*u,.14,.82);const p=new it(new bn(.038,7,5),d);p.position.set(.244*u,.14,.85);const v=new it(new Ps(.07,.24,5),f);v.rotation.x=Math.PI,v.position.set(.105*u,-.195,0),e.add(h,p,v)}return e.scale.setScalar(.85),e}async pterodactylAbduction(e,t,n){const s=this.createPterodactyl(),r=e.position.clone(),o=new O(t.z,0,-t.x).normalize(),a=new os().setFromObject(e).getSize(new O).y+.22,l=e.rotation.y,c=r.clone(),f=new O,d=s.children.slice(2,4);this.effects.add(s),await this.tween(2050,u=>{n&&(n.userData.mood=u<.49?"wonder":u<.65?"brace":"shock"),e.userData.mood=u<.49?"wonder":"shock";const h=$e.smoothstep(u,0,.49),p=$e.smoothstep(u,.52,1),v=6*(h-1)+4*p;s.position.copy(r).addScaledVector(o,v),s.position.y+=a+2.7*(1-h)**2+3.4*p*p,s.rotation.set(-Math.atan(.9*(h-1)+1.7*p),Math.atan2(o.x,o.z),0,"YXZ"),d.forEach((m,g)=>m.rotation.z=(g?-1:1)*Math.sin(u*32)*.46),e.position.copy(r).addScaledVector(o,4*p),e.position.y+=3.4*p*p,e.rotation.y=l+.22*Math.sin(p*Math.PI*2),c.copy(e.position),c.y+=$e.lerp(.74,a*.6,h),this.view(c,f.copy(t).multiplyScalar((5.4+1.7*h)/Math.min(1,this.camera.aspect)))},[[.02,"flap"],[.12,"cry"],[.23,"flap"],[.43,"flap"],[.63,"flap"],[.82,"flap"]]),e.removeFromParent(),ts(s)}async policeArrest(e,t,n){const s=[Zh(-1),Zh(1)],r=e.position.clone(),o=t.clone().setY(0).normalize(),a=new O(o.z,0,-o.x),l=Math.atan2(o.x,o.z),c=new ea(3767551,0,2.4);this.effects.add(c,...s.map(h=>h.root));const f=$e.smoothstep,d=r.clone(),u=t.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));try{await this.tween(2850,h=>{n.userData.mood=h<.44?"alert":h<.59?"wink":"happy",e.userData.mood=h<.44?"shock":"down";const p=f(h,0,.37),v=f(h,.31,.48),m=f(h,.44,.55),g=f(h,.59,1),_=Math.min(1,Math.sin(p*Math.PI)*2.8+Math.sin(g*Math.PI)*3),y=Math.PI*(5*p+7*g),x=.5+.5*Math.cos(h*10*Math.PI);d.copy(r).addScaledVector(o,g*3.4),e.position.copy(d),e.position.y+=.21*m+.05*_*Math.abs(Math.sin(y)),e.rotation.z=.095*m*Math.sin(y);for(const{root:E,pose:b,sign:M}of s)E.position.copy(d).addScaledVector(a,M*(.625+2.55*(1-p))),E.position.addScaledVector(o,-.32*(1-p)),E.rotation.y=l-M*(1-v)*1.44,b(y+M*.2,_,m,M<0?x:1-x);c.position.copy(d).addScaledVector(a,.6*(1-2*x)),c.position.y+=1.3,c.color.setHex(x>.5?3242751:16726096),c.intensity=p*(1-g)*2,d.addScaledVector(o,-g*g*g*2.35).setY(.85),this.view(d,u)},[[0,"siren"],[.09,"step"],[.16,"step"],[.23,"step"],[.3,"step"],[.36,"whistle"],[.51,"cuffs"],[.6,"siren"],[.68,"step"],[.74,"step"],[.79,"step"],[.84,"step"],[.9,"step"]])}finally{e.removeFromParent();for(const{root:h}of s)h.traverse(p=>{p instanceof it&&(p.geometry.dispose(),p.material.dispose())});this.effects.clear()}}async trapdoorExit(e){const t=new it(new In(.45,.08,6,16),new gn({color:16757566,emissive:7548928}));t.rotation.x=Math.PI/2,t.position.copy(e.position),t.position.y=.12,this.effects.add(t);const n=e.position.y;await this.tween(720,s=>{e.rotation.y=s*Math.PI*5,e.scale.setScalar($e.lerp(.92,.03,s)),e.position.y=n-Math.pow(s,2)*.7,t.scale.setScalar(1+Math.sin(s*Math.PI)*.45)},[[0,"portal"],[.84,"pop"]]),this.root.remove(e),ts(t)}async playVictory(e){if(!this.fullScenes||!this.cinema&&!this.finales)return;const t=new Pt,n=this.direction(),s=Math.min(1,this.camera.aspect);this.pieces.forEach(r=>r.visible=!1),this.effects.add(t);try{await this.film(async()=>{if(e==="b"){const u=new Pt,h=new gn({color:9839698}),p=new gn({color:16760138}),v=(g,_,y,x,E,b,M)=>{const S=new it(new Zt(g,_,y),M);S.position.set(x,E,b),u.add(S)};v(1,.17,.92,0,.24,0,h),v(1,1.12,.13,0,.72,-.44,h);for(const g of[-.48,.48])v(.09,1.45,.1,g,.73,-.44,p),v(.09,.6,.1,g,.3,.38,p),v(.13,.1,.95,g,.61,0,p);const m=this.createPiece("k","w");m.position.y=.325,u.add(m),u.rotation.y=Math.atan2(n.x,n.z),u.position.y=.11,t.add(u),await this.approach(new O(0,1,0),n.clone().multiplyScalar(5.4/s),750),this.audio.play("throne"),await this.pterodactylAbduction(u,n);return}t.rotation.y=Math.atan2(n.x,n.z);const r=q1(t,this.createPiece("k","w"),this.createPiece("k","b")),o=new O(0,1.43,0),a=n.clone().setY(.22).normalize(),l=Math.max(6.6,8.55/this.camera.aspect);r(0),await this.approach(o,a.clone().multiplyScalar(l),720);const c=new O(n.z,0,-n.x).normalize(),f=new O,d=new O;await this.tween(4700,u=>{r(u);const h=$e.smoothstep(u,.465,.81),p=.064*Math.sin($e.smoothstep(u,.45,.53)*Math.PI*2);f.copy(o).addScaledVector(c,h).addScaledVector(n,.33*h),f.y+=p-.21*h,d.copy(a).multiplyScalar($e.lerp(l,Math.max(4.65,3.55/s),h)),this.view(f,d)},[[.22,"gavel"],[.32,"swing"],[.45,"clang"],[.58,"step"],[.65,"step"],[.72,"slam"],[.85,"cuffs"],[.88,"sigh"]])})}finally{this.pieces.forEach(o=>o.visible=!0);const r=new Set;t.traverse(o=>{o instanceof it&&(o.geometry.dispose(),r.add(o.material))}),r.forEach(o=>o.dispose()),this.effects.clear()}}async tween(e,t,n=[]){if(!this.cinema&&this.motion==="fast"&&(e/=2),this.skipping){t(1);return}let s=0;const r=this.frameWriter;if(r){const o=r.time;do{const a=Math.min(1,(r.time-o)/e);for(;s<n.length&&n[s][0]<=a;)this.audio.play(n[s++][1]);if(t(a),this.draw(r.time),await r.frame(this.canvas),a===1||this.skipping)return}while(!0)}return new Promise(o=>{const a=performance.now();this.advance=l=>{const c=this.skipping?1:$e.clamp((l-a)/e,0,1);for(;!this.skipping&&s<n.length&&n[s][0]<=c;){const[f,d]=n[s++];(d!=="step"||c-f<.08)&&this.audio.play(d)}t(c),c===1&&(this.advance=void 0,o())}})}setTheme(e){this.invalidate(),this.scene.background=this.skies[e],this.scene.fog=new fr(e==="blue"?3229530:es.sky,18,45),this.renderer.toneMappingExposure=e==="blue"?.78:1.05}resetCamera(){this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.minDistance=9;const e=this.playerColor==="w"?1:-1;this.controls.target.set(0,.25,0),this.camera.position.set(7.7*e,9.25,10.4*e).setLength(this.boardDistance()).add(this.controls.target),this.controls.update()}topCamera(){this.camera.position.set(0,14.5/Math.min(1,this.camera.aspect),.01),this.controls.target.set(0,0,0),this.controls.update()}flipCamera(){this.camera.position.x*=-1,this.camera.position.z*=-1,this.controls.update()}boardDistance(){return Math.max(16.9,20.1/this.camera.aspect)}bindInput(){this.renderer.domElement.addEventListener("contextmenu",e=>e.preventDefault()),this.renderer.domElement.addEventListener("pointerup",e=>{if(e.button!==0||!this.handler)return;const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects([...this.pieces.values(),...this.boardMeshes.values()],!0);for(const r of n){const a=r.object.userData.pieceRoot?.userData.square??r.object.userData.square;if(a){this.handler(a);return}}const s=new ti(new O(0,1,0),0).intersectLine(new Xp(this.camera.position,this.raycaster.ray.at(50,new O)),new O);if(s){const r=Cx(s.x,s.z);r&&this.handler(r)}}),this.renderer.domElement.addEventListener("keydown",e=>{e.key==="Escape"&&this.setHighlights(null,[])})}resize(){if(this.frameWriter)return;this.invalidate();const[e,t]=this.filmSize??[Math.max(1,this.mount.clientWidth),Math.max(1,this.mount.clientHeight)],n=this.filmSize?1:Math.min(window.devicePixelRatio,innerWidth<700?1.5:2);this.renderer.getPixelRatio()!==n&&this.renderer.setPixelRatio(n);const s=this.boardDistance();if(this.camera.aspect=e/t,!this.filming){const r=this.camera.position.clone().sub(this.controls.target);this.camera.position.copy(this.controls.target).add(r.multiplyScalar(this.boardDistance()/s))}this.camera.fov=39,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}animate=()=>{if(this.animationFrame=requestAnimationFrame(this.animate),this.frameWriter)return;const e=performance.now(),t=!!this.advance||this.filming;if(!t&&this.covered?.()&&!this.onFrame)return;this.advance?.(e),this.filming||this.controls.update();const n=this.cinema||this.motionOff||!this.reactions&&(!this.danger.size||e-this.positionSince>=2850);!t&&n&&!this.dirty&&!this.onFrame||(this.draw(e),this.dirty=t||!n)};draw(e){const t=this.scene.fog;t instanceof fr&&(t.near=Math.max(18,this.camera.position.length()+4),t.far=t.near+27),this.emote(e);const n=this.scene.background;this.camera.getWorldDirection(this.look),n.repeat.x=Math.min(1,this.camera.aspect*.24),n.offset.x=Math.atan2(this.look.x,-this.look.z)/(2*Math.PI)-n.repeat.x*.5,this.renderer.render(this.scene,this.camera),this.onFrame?.(this.canvas)}dispose(){cancelAnimationFrame(this.animationFrame),this.controls.dispose(),this.skies.sunset.dispose(),this.skies.blue.dispose(),this.renderer.dispose()}}const Px={student:{skill:0,time:180},tactician:{skill:7,time:500},master:{skill:16,time:1200}};class Lx{worker=null;ready=null;generation=0;mode="stockfish";init(){if(this.ready)return this.ready;const e=new Promise((t,n)=>{try{const s=new Worker("./engine/stockfish-19-lite-single.js");this.worker=s;const r=window.setTimeout(()=>n(new Error("engine timeout")),8e3);s.addEventListener("message",o=>{String(o.data).includes("uciok")&&s.postMessage("isready"),String(o.data).includes("readyok")&&(clearTimeout(r),t())}),s.addEventListener("error",()=>n(new Error("engine load failed")),{once:!0}),s.postMessage("uci")}catch(s){n(s)}}).catch(()=>{this.mode="reserve",this.worker?.terminate(),this.worker=null});return this.ready=e,e}async choose(e,t){const n=++this.generation;if(await this.init(),n!==this.generation)return null;if(!this.worker)return this.reserveMove(e,t);const s=Px[t];return new Promise(r=>{const o=this.worker,a=window.setTimeout(()=>{c(),o.terminate(),this.worker=null,this.mode="reserve",r(this.reserveMove(e,t))},s.time+6e3),l=f=>{const d=String(f.data).match(/^bestmove\s+(\S+)/);d&&(c(),r(n===this.generation&&d[1]!=="(none)"?d[1]??null:null))},c=()=>{clearTimeout(a),o.removeEventListener("message",l)};o.addEventListener("message",l),o.postMessage(`setoption name Skill Level value ${s.skill}`),o.postMessage(`position fen ${e}`),o.postMessage(`go movetime ${s.time}`)})}abort(){this.generation+=1,this.worker?.postMessage("stop")}dispose(){this.abort(),this.worker?.terminate(),this.worker=null}reserveMove(e,t){const n=new ri(e),s=n.moves({verbose:!0});if(!s.length)return null;const r={p:100,n:320,b:330,r:500,q:900,k:0},o=s.map(l=>{let c=l.captured?r[l.captured]??0:0;return l.promotion&&(c+=r[l.promotion]??0),n.move(l),n.inCheck()&&(c+=45),n.undo(),{uci:`${l.from}${l.to}${l.promotion??""}`,score:c+Math.random()*25}}).sort((l,c)=>c.score-l.score),a=t==="student"?Math.min(5,o.length):t==="tactician"?Math.min(2,o.length):1;return o[Math.floor(Math.random()*a)]?.uci??null}}const Dx={hoof:[[183,86,.092,.103],[421,258,.068,.046],[147,76,.112,.085,.064],[362,228,.072,.036,.066]],slap:[[690,153,.062,.053],[248,78,.167,.112,.008],[162,85,.11,.038,.113]],referee:[[1720,2100,.281,.036,0,"sine"],[1751,2127,.272,.03,.002,"sine"],[3610,4120,.192,.011,.026,"sine"]],snort:[[116,61,.346,.083],[152,89,.309,.031,.072]],thunder:[[127,28,.76,.121],[64,32,1.15,.095,.077],[97,38,.865,.068,.242]],choir:[[330,330,1.48,.026],[440,441,1.67,.035],[554,555,1.59,.03,.04],[659,662,1.33,.028,.14],[880,884,1.16,.019,.24]],abyss:[[110,82,1.72,.045],[165,123,1.64,.045,.02],[218,166,1.46,.025,.06],[331,247,1.52,.022,.09]],orbit:[[210,980,.48,.04,0,"sine"],[220,1030,.48,.034,.02,"sine"]],beam:[[320,1220,.88,.04],[644,2440,.88,.024],[400,1330,.68,.03,.19]],fall:[[1440,106,.95,.055,0,"sine"]],chord:[[131,129,1,.12],[165,163,1.1,.09],[196,192,1,.08],[262,253,1,.065],[494,310,.54,.04,.05]],splash:[[68,200,.29,.1],[208,53,.42,.07,.07],[630,245,.29,.05,.22],[325,811,.18,.04,.34]],chime:[[523,525,.34,.06],[659,655,.35,.06,.09],[784,785,.42,.055,.18],[1046,1044,.58,.055,.27]],move:[[240,105,.11,.08]],capture:[[156,60,.16,.1]],check:[[520,620,.23,.05]],swing:[[270,920,.19,.035]],bonk:[[145,54,.24,.14],[640,225,.19,.05,.02]],draw:[[720,1150,.1,.036],[1060,620,.09,.03,.09]],pop:[[950,120,.2,.08,0,"sine"],[190,70,.15,.08]],flap:[[126,44,.22,.07],[205,85,.17,.025,.04]],cry:[[540,1370,.26,.045],[1370,390,.44,.05,.22]],siren:[[480,825,.32,.045,0,"sine"],[825,480,.32,.04,.3,"sine"]],step:[[165,65,.09,.065],[280,90,.075,.025,.025]],cuffs:[[1280,950,.08,.048],[1880,1530,.12,.038,.068]],slam:[[125,54,.21,.115],[620,510,.16,.05],[835,795,.23,.036,.03]],sigh:[[330,145,.48,.045,0,"sine"],[169,78,.45,.03,.05]],whistle:[[880,1380,.15,.05,0,"sine"],[1380,1120,.16,.046,.16,"sine"]],portal:[[820,68,.65,.065,0,"sine"],[440,49,.55,.045,.1]],gavel:[[215,78,.18,.15],[460,190,.11,.06],[160,75,.18,.04,.12]],clang:[[94,42,.35,.15],[430,410,.55,.055],[691,675,.42,.045],[1190,1150,.31,.025]],throne:[[295,295,.2,.05],[370,370,.22,.055,.16],[440,440,.39,.05,.32]]},Ix={step:[[490,.86,.066,.094]],hoof:[[1070,1.6,.062,.195],[710,1.43,.08,.146,.065]],slap:[[1800,.61,.082,.29],[3920,.91,.047,.155,.014],[1130,.89,.137,.053,.105]],swing:[[985,.79,.193,.112,0,.112]],snort:[[507,1.25,.25,.19,0,.048],[780,1.39,.328,.13,.087,.063]],referee:[[2650,.91,.226,.069]],bonk:[[732,1.28,.136,.171],[1630,1.18,.065,.123,.007]],slam:[[196,.83,.31,.217],[956,.67,.168,.126,.008]],thunder:[[1659,.62,.192,.128],[479,.68,.513,.219,.024],[136,.76,1.16,.36,.073,.052],[212,1.06,.828,.216,.28,.112]],choir:[[2470,.61,1.43,.021,0,.46]],abyss:[[327,.72,1.64,.144,0,.53]]},ru=new WeakMap;function Nx(i){let e=ru.get(i);if(!e){e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const t=e.getChannelData(0);let n=73517;for(let s=0;s<t.length;s++)n=Math.imul(n,1664525)+1013904223|0,t[s]=n/2147483648;ru.set(i,e)}return e}class Ux{soundtrack;enabled=!0;context;master;unlock(){!this.enabled||!window.AudioContext||(this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.connect(this.context.destination)),this.context.state==="suspended"&&this.context.resume().catch(()=>{}))}recording(){if(this.unlock(),!this.enabled||!this.context||!this.master)return;const e=this.context.createMediaStreamDestination(),t=this.master;t.connect(e);const n=this.context;let s;return{stream:e.stream,play(r){s=n.createBufferSource(),s.buffer=r,s.connect(e),s.start()},close(){s?.stop(),s?.disconnect(),t.disconnect(e)}}}toggle(){return this.enabled=!this.enabled,this.unlock(),this.master&&this.context&&this.master.gain.setTargetAtTime(this.enabled?1:0,this.context.currentTime,.008),this.enabled}play(e){if(this.soundtrack){this.soundtrack(e);return}const t=this.context;!this.enabled||!t||!this.master||t.state!=="running"||this.schedule(e,t,this.master,t.currentTime)}schedule(e,t,n,s){for(const[a,l,c,f,d=0,u=.003]of Ix[e]??[]){const h=s+d,p=t.createBufferSource(),v=t.createBiquadFilter(),m=t.createGain();p.buffer=Nx(t),v.type="bandpass",v.frequency.value=a,v.Q.value=l,m.gain.setValueAtTime(0,h),m.gain.linearRampToValueAtTime(f,h+u),m.gain.exponentialRampToValueAtTime(1e-4,h+c),p.connect(v).connect(m).connect(n),p.start(h,d,c)}const r=Dx[e],o=e==="choir"||e==="abyss";for(const[a,l,c,f,d=0,u="triangle"]of r){const h=s+d,p=t.createOscillator(),v=t.createGain();p.type=u,p.frequency.setValueAtTime(a,h),p.frequency.exponentialRampToValueAtTime(l,h+c),v.gain.setValueAtTime(0,h),v.gain.linearRampToValueAtTime(f,h+(o?.312:.008)),(o||e==="referee")&&v.gain.setValueAtTime(f*.93,h+c*.62),v.gain.exponentialRampToValueAtTime(1e-4,h+c),p.connect(v).connect(n),p.start(h),p.stop(h+c+.01)}}}const Cd=document.querySelector("#app");if(!Cd)throw new Error(N("Missing application root"));Cd.innerHTML=`
  <main class="shell">
    <div class="scene" id="scene"></div>
    <button hidden id="skip-scene">${N("Skip")} ${xi('<path d="M5 5l10 7-10 7zM19 5v14"/>')}</button>
    <aside class="panel game-panel" aria-label="${N("Game panel")}">
      <header class="panel-heading">
        <h1>${Oc}Funny Chess</h1>
        ${Bc}
        <button id="snapshot" class="tool" data-snapshot title="${N("Save screenshot as PNG")}" aria-label="${N("Save screenshot as PNG")}">${vt("camera")}</button>
        <button id="theme" class="tool" aria-label="${N("Change lighting")}" title="${N("Change lighting")}">${vt("moon")}</button>
        <button id="sound" class="tool" title="${N("Sound")}" aria-label="${N("Sound")}"></button>
      </header>
      <div class="game-summary">
        <div class="opponent">
          <div class="avatar" aria-hidden="true">${vt("bot")}</div>
          <div><strong>${N("Oleksa")}</strong><span id="engine-level"></span></div>
        </div>
        <div class="status">
          <strong id="turn-status" role="status"></strong>
          <span id="last-status"></span>
        </div>
      </div>
      <div id="clock-pair" hidden>
        <div>${N("White")} <span id="clock-w"></span></div>
        <div>${N("Black")} <span id="clock-b"></span></div>
      </div>
      <section class="history" aria-label="${N("Move list")}">
        <div class="move-columns"><span>№</span><span>${N("White")}</span><span>${N("Black")}</span></div>
        <div class="moves" id="moves"></div>
      </section>
      <div class="captured" id="captured" aria-label="${N("Captured pieces")}"></div>
      <div id="match-controls" hidden>
        <button id="draw">${N("Draw")}</button><button id="resign">${vt("flag")}${N("Resign")}</button>
        <button id="decline" hidden>${N("Decline")}</button>
      </div>
      <div class="actions">
        <button id="room-link" hidden>${vt("link")}${N("Invite")}</button>
        <button id="undo" title="${N("Undo move")}">${vt("undo")}${N("Undo")}</button>
        <button id="hint" title="${N("Show a possible move")}">${vt("hint")}${N("Hint")}</button>
        <button id="camera" title="${N("Change view")}">${vt("orbit")}${N("Camera")}</button>
      </div>
      <button id="menu-button">${vt("back")}${N("Back to menu")}</button>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <header class="menu-heading">
          <img width="34" height="34" src="./favicon.svg" alt="">
          <h2>Funny Chess</h2>
          <button id="menu-sound" aria-label="${N("Sound")}" title="${N("Sound")}"></button>
          ${Bc}
        </header>
        <div id="account" hidden>
          <div class="player"><span id="portrait" hidden></span><strong id="nick">${N("Guest")}</strong>
            <button id="login">${N("Sign in with Telegram")}</button>
          </div>
          <small id="account-note" role="status"></small>
        </div>
        <div class="settings">
          <label>${xi('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')}${N("Language")}<select id="language"></select></label>
          <label>${xi('<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>')}${N("Your color")}<select id="color"><option value="w">${N("White")}</option><option value="b">${N("Black")}</option><option value="random">${N("Random")}</option></select></label>
          <label>${xi('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>')}${N("Friend timer")}<select id="minutes"><option value="0">${N("Untimed")}</option><option value="3">3 ${N("min")}</option><option value="5">5 ${N("min")}</option><option value="10">10 ${N("min")}</option></select></label>
          <label>${xi('<path d="M4 19v-3h3v3zm6 0v-8h3v8zm6 0V5h3v14z"/>')}${N("AI level")}<select id="difficulty"><option value="student">${N("Beginner")}</option><option value="tactician">${N("Tactician")}</option><option value="master">${N("Master")}</option></select></label>
        </div>
        <div class="menu-buttons">
          <button class="primary" id="new-game">${xi('<path d="M6 4v16l13-8z" fill="currentColor"/>')}${N("New game")}</button>
          <button id="create-room">${xi('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 5"/>')}${N("Play with a friend")}</button>
          <button id="pair">${vt("user")}${N("Two on one device")}</button>
          <button id="resume-pair" hidden>${N("Resume local game")}</button>
          <button id="cinema">${vt("film")}${N("Cinema")}</button>
          <button id="continue" hidden>${N("Resume vs AI")}</button>
          <button id="resume-room" hidden>${N("Return to room")}</button>
          <button id="friend-back" hidden>${vt("back")}${N("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="menu hidden" id="lobby" role="dialog" aria-modal="true" aria-labelledby="lobby-title">
      <section class="menu-card">
        <header class="menu-heading">${Oc}<h2 id="lobby-title"></h2></header>
        <p id="lobby-note" role="status"></p>
        <div class="menu-buttons">
          <input readonly hidden id="invite" aria-label="${N("Room link")}">
          <button hidden class="primary" id="copy-invite">${vt("copy")}${N("Copy link")}</button>
          <button hidden id="share-telegram">${vt("send")}${N("Invite via Telegram")}</button>
          <button hidden class="primary" id="join-room">${N("Join game")}</button>
          <button id="leave-room">${vt("back")}${N("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="modal hidden" id="promotion" role="dialog" aria-modal="true" aria-labelledby="promotion-title">
      <section class="modal-card"><h2 id="promotion-title">${N("Promote pawn")}</h2>
        <div class="promotion-options">
          <button data-piece="q"><span aria-hidden="true">♛</span>${N("Queen")}</button>
          <button data-piece="r"><span aria-hidden="true">♜</span>${N("Rook")}</button>
          <button data-piece="b"><span aria-hidden="true">♝</span>${N("Bishop")}</button>
          <button data-piece="n"><span aria-hidden="true">♞</span>${N("Knight")}</button>
        </div>
      </section>
    </div>
    <dialog class="modal-card" id="resign-dialog" aria-labelledby="resign-title">
      <h2 id="resign-title">${N("Resign?")}</h2>
      <p>${N("Your opponent will win this game.")}</p>
      <form method="dialog"><button value="cancel" autofocus>${N("Cancel")}</button><button class="primary" value="resign">${N("Resign")}</button></form>
    </dialog>
    <div class="modal hidden" id="result" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <section class="modal-card">
        <h2 id="result-title"></h2><p id="result-reason"></p>
        <div class="menu-buttons">
          <button class="primary" id="rematch">${N("Rematch")}</button>
          <button hidden id="highlights">${vt("film")}${N("Watch highlights")}</button>
          <button id="save-png" data-snapshot>${vt("camera")}${N("Save screenshot as PNG")}</button>
          <button id="save-pgn">${vt("download")}${N("Save moves as PGN")}</button>
          <button id="result-menu">${vt("back")}${N("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="toast hidden" id="toast" role="status"></div>
    <div class="sr-only" id="announcer" aria-live="polite"></div>
  </main>`;const ke=i=>{const e=document.getElementById(i);if(!e)throw new Error(`${N("Missing element")} #${i}`);return e},ce=new ls,ci=new Lx,En=new Ux,Ve=new Rx(ke("scene"),En),Rr=Af(Ve,En);window.addEventListener("pointerdown",()=>En.unlock(),!0);window.addEventListener("keydown",()=>En.unlock(),!0);let Sn=null,zt=!1,zn=!1,ou=0,lr=0,wn=null;const Qn=ke("menu");Ve.covered=()=>!Qn.classList.contains("hidden");const Ds=ke("promotion"),Ws=ke("result"),$n=ke("turn-status"),Ox=ke("last-status"),Rd=ke("announcer");let au;function Dn(i){clearTimeout(au);const e=ke("toast");e.textContent=i,e.classList.remove("hidden"),au=window.setTimeout(()=>e.classList.add("hidden"),2200)}function Fx(i){return{student:N("Beginner"),tactician:N("Tactician"),master:N("Master")}[i]}function Pd(){const i=gt.state;if(i?.minutes)for(const e of["w","b"]){const t=Math.ceil(gt.left(e)/1e3),n=ke("clock-"+e);n.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),n.classList.toggle("running",i.start!==null&&(i.moves.length%2?"b":"w")===e),n.classList.toggle("low",t<=20)}}const Ko=ke("highlights");let is;function Ld(){is||(is=df(ce.chess.history({verbose:!0}),ce.notes,ce.playerColor,ce.theme),Ko.hidden=!is.clips.length),Ve.cinema||Ws.classList.remove("hidden")}Ko.onclick=()=>{!is?.clips.length||Ve.cinema||(Ws.classList.add("hidden"),Id(is,()=>{Ws.classList.remove("hidden"),Ko.focus()}))};function kx(){const i=gt.state;if(!i)return;ke("clock-pair").hidden=!i.minutes,Pd(),ke("match-controls").hidden=!i.ready||!!i.end;const e=!!i.offered&&i.offered!==i.color,t=ke("draw");t.textContent=e?N("Accept draw"):i.offered?N("Draw offered"):N("Draw"),t.disabled=i.offered===i.color||!gt.online||zn||zt,ke("decline").hidden=!e,ke("resign").hidden=e;for(const s of["resign","decline"])ke(s).disabled=!gt.online||zn||zt;const n=ke("rematch");if(n.textContent=i.rematch===i.color?N("Waiting for friend…"):i.rematch?N("Accept rematch"):N("Offer rematch"),n.disabled=!gt.online||i.rematch===i.color||zn||zt,document.querySelector(".opponent strong").textContent=gt.online?i.connected?N("Friend online"):N("Friend offline"):N("Connection lost"),Ko.disabled=zn||i.rematch===i.color,i.end&&!ce.result()){const s=i.end.winner===null?N("Draw"):i.end.winner===i.color?N("Victory"):N("Defeat");ke("result-title").textContent=s,ke("result-reason").textContent=Qo(i.end.reason),Ld(),$n.textContent=s}}function Dd(i){return ce.localPair&&ce.chess.isCheckmate()?ce.chess.turn()==="w"?N("Black wins"):N("White wins"):Qo(i)}function Jt(){const i=ce.chess.history({verbose:!0}),e=ke("moves");e.innerHTML="";for(let s=0;s<i.length;s+=2){const r=document.createElement("span");r.textContent=`${s/2+1}.`;const o=document.createElement("span");o.textContent=i[s]?.san??"";const a=document.createElement("span");a.textContent=i[s+1]?.san??"",s+2>=i.length&&((i[s+1]?a:o).className="latest"),e.append(r,o,a)}const t={p:"♟",n:"♞",b:"♝",r:"♜",q:"♛"};ke("captured").textContent=i.filter(s=>s.captured).map(s=>t[s.captured??""]??"").join(" "),gt.active?ke("engine-level").textContent=ce.playerColor==="w"?N("You play White"):N("You play Black"):ce.localPair?ke("engine-level").textContent="":ke("engine-level").textContent=`${Fx(ce.difficulty)} • ${ci.mode==="stockfish"?"Stockfish":N("backup AI")}`,ke("theme").innerHTML=vt(ce.theme==="blue"?"sun":"moon"),ke("theme").title=ce.theme==="blue"?N("Evening sky"):N("Blue hour"),$n.dataset.color=ce.chess.turn();const n=ce.result();n?$n.textContent=`${Dd(n.title)} — ${Qo(n.reason)}`:ce.localPair?$n.textContent=(ce.chess.turn()==="w"?N("White to move"):N("Black to move"))+(ce.chess.inCheck()?" · "+N("Check."):""):gt.active&&!gt.online?$n.textContent=N("Reconnecting…"):gt.active&&zn?$n.textContent=N("Confirming move…"):gt.active&&(zt||!ce.isHumanTurn())?$n.textContent=N(zt?"Moving…":"Friend’s turn"):zt||!ce.isHumanTurn()?$n.textContent=N("Oleksa is thinking…"):$n.textContent=ce.chess.inCheck()?N("Your turn — check!"):N("Your turn"),Ox.textContent=i.length?`${N("Last move:")} ${i.at(-1)?.san??""}`:N("Starting position"),gt.active&&kx(),requestAnimationFrame(()=>e.scrollTo({top:e.scrollHeight,left:e.scrollWidth}))}async function sa(i,e=!1){Rr.skip.hidden=!e;const t=["camera","undo","hint","menu-button"].map(n=>ke(n));t.forEach(n=>n.disabled=!0);try{await i()}finally{Rr.skip.hidden=!0,t.forEach(n=>n.disabled=!1)}}async function bc(i,e){gt.active||(i.captured&&(e=uf(ce.notes,ce.chess.history().length,i)),ce.save()),await sa(async()=>{if(i.captured&&e){const t=await Ve.animateCapture(i.from,i.to,i.color,i.isEnPassant(),e);t&&Dn(jo[t])}else await Ve.animateMove(i.from,i.to);Ve.sync(ce.chess),wn=[i.from,i.to],Ve.setHighlights(null,[],wn)},!!i.captured&&Ve.fullScenes)}async function ra(){const i=ce.result();if(!i)return!1;if(ce.phase="finished",gt.active||ce.save(),Rr.dialog.close(),ce.chess.isCheckmate()&&Ve.fullScenes&&Ve.finales){const e=ce.chess.turn()==="b"?"w":"b";Dn(N(e==="w"?"The chess court is in session!":"Did someone call an air taxi for the throne?")),await sa(()=>Ve.playVictory(e),!0)}return ke("result-title").textContent=Dd(i.title),ke("result-reason").textContent=`${Qo(i.reason)}. ${N("Moves:")} ${Math.ceil(ce.chess.history().length/2)}.`,Ld(),En.play(ce.chess.isCheckmate()?"check":"move"),Jt(),!0}async function lu(i,e,t){if(zt||zn)return;if(gt.active){if(Sn=null,Ve.setHighlights(null,[],wn),!ce.legalMoves(i).some(s=>s.to===e&&s.promotion===t)){Dn(N("Illegal move"));return}zn=gt.send(i+e+(t??"")),zn||Dn(N("Waiting for connection")),Jt();return}const n=ce.move(i,e,t);if(!n){Dn(N("Illegal move"));return}if(zt=!0,ce.phase="animating",Sn=null,Ve.setHighlights(null,[]),await bc(n),!ce.localPair&&Ve.fullScenes&&Ve.drama){const s=mf(ce.chess,n);if(s){const r=ce.chess.history().length;ce.notes[r]={...ce.notes[r],queen:s},ce.save(),Jt(),$n.textContent=N("Queen • Seriously?"),await sa(()=>Ve.disbelief(s),!0)}}En.play(n.captured?"capture":ce.chess.inCheck()?"check":"move"),ce.save(),zt=!1,Jt(),Rd.textContent=`${n.san}. ${ce.chess.inCheck()?N("Check."):""}`,await ra()||await Ec()}async function Ec(){if(ce.isHumanTurn()||ce.result()){ce.phase="human",Jt();return}zt=!0,ce.phase="engine",Jt();const i=await ci.choose(ce.chess.fen(),ce.difficulty);if(!i||ce.isHumanTurn()){zt=!1,Jt();return}const e=ce.moveUci(i);if(!e){zt=!1,Dn(N("The engine returned an illegal move"));return}ce.phase="animating",await bc(e),ce.result()||Ve.noticeThreats(ce.chess),En.play(e.captured?"capture":ce.chess.inCheck()?"check":"move"),ce.save(),zt=!1,ce.phase="human",Jt(),await ra()}const Id=H1(Ve,En,()=>{Ve.setTheme(ce.theme),Ve.setPlayerColor(ce.playerColor),Ve.sync(ce.chess),Ve.setHighlights(null,[],wn)});Ve.onSelect(i=>{if(Ve.cinema||gt.state?.end||zn||gt.active&&(!gt.online||!gt.state?.ready)||zt||ce.phase==="finished"||!ce.isHumanTurn()||!Qn.classList.contains("hidden"))return;const e=ce.chess.get(i);if(!Sn){if(e?.color!==ce.chess.turn())return;Sn=i;const n=ce.legalMoves(i).map(s=>s.to);Ve.setHighlights(Sn,n,wn),Rd.textContent=`${N("Selected square")} ${i}`;return}if(e?.color===ce.chess.turn()){Sn=i,Ve.setHighlights(Sn,ce.legalMoves(i).map(n=>n.to),wn);return}const t=Sn;if(!ce.legalMoves(t).some(n=>n.to===i)){Dn(N("Choose a highlighted square"));return}Sn=null,ce.needsPromotion(t,i)?(ce.phase="promotion",Ds.classList.remove("hidden"),Ds.querySelector("button")?.focus(),Ds.querySelectorAll("[data-piece]").forEach(n=>{n.onclick=()=>{Ds.classList.add("hidden"),lu(t,i,n.dataset.piece)}})):lu(t,i)});function Nd(){is=void 0,lr=0,document.querySelector(".actions").classList.toggle("online-actions",ce.localPair),ke("hint").hidden=ce.localPair,document.querySelector(".opponent strong").textContent=ce.localPair?N("Two on one device"):N("Oleksa"),document.querySelector(".avatar").innerHTML=vt(ce.localPair?"user":"bot")}function wc(i,e,t=!1){ci.abort(),ce.newGame(i,e,t),Nd(),wn=null,Sn=null,zt=!1,Ve.setPlayerColor(i),Ve.setTheme(ce.theme),Ve.sync(ce.chess),Ve.setHighlights(null,[],null),Qn.classList.add("hidden"),Ws.classList.add("hidden"),Jt(),Ec()}ke("new-game").addEventListener("click",()=>{const i=ke("color").value,e=i==="random"?Math.random()<.5?"w":"b":i;wc(e,ke("difficulty").value)});const Fr=ke("continue");Fr.hidden=!ls.hasSave();ke("pair").onclick=()=>wc("w","student",!0);const kr=ke("resume-pair");kr.hidden=!ls.hasSave(!0);kr.onclick=()=>Ud(!0);Fr.onclick=()=>Ud(!1);function Ud(i){if(!ce.load(i)){Dn(N("Saved game is corrupted"));return}Nd(),Sn=null;const e=ce.chess.history({verbose:!0}).at(-1);wn=e?[e.from,e.to]:null,Ve.setHighlights(null,[],wn),Ve.setPlayerColor(ce.playerColor),Ve.setTheme(ce.theme),Ve.sync(ce.chess),Qn.classList.add("hidden"),Jt(),(async()=>await ra()||await Ec())()}ke("undo").addEventListener("click",()=>{if(ci.abort(),zt=!1,!ce.undoDecision()){Dn(N("No moves to undo"));return}Sn=null,wn=null,Ve.sync(ce.chess),Ve.setHighlights(null,[],null),Jt()});ke("hint").addEventListener("click",async()=>{if(!(zt||gt.active||ce.localPair||ce.phase!=="human"||!ce.isHumanTurn())){zt=!0,$n.textContent=N("Analyzing…");try{await sa(async()=>{const i=await ci.choose(ce.chess.fen(),"master"),e=ce.legalMoves().find(t=>t.lan===i);if(!e||ci.mode!=="stockfish"){Dn(N("Hint unavailable"));return}Sn=e.from,Ve.setHighlights(e.from,[e.to],wn),Dn(N("Try")+" "+e.from+"–"+e.to+(e.promotion?"="+e.promotion.toUpperCase():""))})}finally{zt=!1,Jt()}}});ke("camera").addEventListener("click",()=>{lr=(lr+1)%3,lr===1?Ve.topCamera():lr===2?Ve.flipCamera():Ve.resetCamera()});const Kl=ke("menu-sound");function Od(){Kl.innerHTML=nl(En.enabled),Kl.setAttribute("aria-pressed",String(En.enabled)),ke("sound").innerHTML=nl(En.enabled),ke("sound").setAttribute("aria-pressed",String(En.enabled))}Od();Kl.onclick=()=>ke("sound").click();ke("sound").addEventListener("click",()=>{En.toggle(),Od(),Rr.save(),Qn.classList.contains("hidden")&&Dn(En.enabled?N("Sound on"):N("Sound off"))});ke("theme").addEventListener("click",()=>{ce.theme=ce.theme==="sunset"?"blue":"sunset",Ve.setTheme(ce.theme),!gt.active&&Qn.classList.contains("hidden")&&ce.save(),Jt()});ke("menu-button").addEventListener("click",()=>{if(gt.active)return gt.leave();ci.abort(),zt=!1,Qn.classList.remove("hidden"),Fr.hidden=!ls.hasSave(),kr.hidden=!ls.hasSave(!0)});function oa(i){zt||zn||!gt.online||(zn=gt.send(void 0,i),Jt())}ke("draw").onclick=()=>oa(gt.state?.offered?"accept":"draw");ke("decline").onclick=()=>oa("decline");const Pr=ke("resign-dialog");ke("resign").onclick=()=>{Pr.returnValue="cancel",Pr.showModal()};Pr.onclose=()=>{Pr.returnValue==="resign"&&!gt.state?.end&&oa("resign")};ke("rematch").onclick=()=>gt.active?oa("rematch"):wc(ce.playerColor,ce.difficulty,ce.localPair);ke("save-pgn").addEventListener("click",()=>{const i=gt.state?.end;!i&&ce.chess.isGameOver()&&ce.chess.setHeader("Result",ce.chess.isCheckmate()?ce.chess.turn()==="w"?"0-1":"1-0":"1/2-1/2"),i&&ce.chess.setHeader("Result",i.winner===null?"1/2-1/2":i.winner==="w"?"1-0":"0-1");const e=new Blob([ce.chess.pgn()],{type:"application/x-chess-pgn"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="funny-chess.pgn",t.click(),URL.revokeObjectURL(t.href)});ke("result-menu").addEventListener("click",()=>{if(gt.active)return gt.leave();Ws.classList.add("hidden"),Qn.classList.remove("hidden"),Fr.hidden=!ls.hasSave(),kr.hidden=!ls.hasSave(!0)});window.addEventListener("beforeunload",()=>ci.dispose());new URLSearchParams(location.search).has("testMode")&&(window.__quietPeakTest={capture:async i=>{Qn.classList.add("hidden"),ce.chess.load("7k/8/8/4q3/4R3/8/8/7K w - - 0 1"),Ve.sync(ce.chess);try{await Ve.animateCapture("e4","e5","w",!1,i)}finally{Ve.sync(ce.chess)}},victory:async(i="w")=>{Qn.classList.add("hidden"),await Ve.playVictory(i)}});async function Bx(i){const e=ou!==i.round;if(e){ce.localPair=!1,ou=i.round,is=void 0,ce.notes={},wn=null,Ws.classList.add("hidden"),document.querySelector(".shell").classList.add("multiplayer"),ci.abort(),ce.chess.reset(),ce.playerColor=i.color,Ve.setPlayerColor(i.color),Ve.sync(ce.chess);for(const n of["undo","hint"])ke(n).hidden=!0;ke("room-link").hidden=!1,document.querySelector(".avatar").innerHTML=vt("user"),document.querySelector(".actions").classList.add("online-actions")}zn=!1;const t=ce.chess.history().length;if(i.end&&(Rr.dialog.close(),Pr.close("cancel"),Ds.classList.add("hidden"),ce.phase="finished",Sn=null,Ve.cinema||Ve.setHighlights(null,[],wn)),!e&&i.moves.length===t){Jt();return}Sn=null,Ds.classList.add("hidden"),zt=!0;try{for(const[n,s]of i.moves.slice(t).entries()){s.exit&&(ce.notes[t+n+1]={exit:s.exit});const r=ce.moveUci(s.uci);if(!r)throw Error("Invalid room history");wn=[r.from,r.to],!e&&i.moves.length===t+1&&(Ve.setHighlights(null,[]),await bc(r,s.exit),i.minutes&&!i.end&&ce.isHumanTurn()&&i.start!==null&&i.start>i.now&&gt.send(void 0,"viewed"),En.play(r.captured?"capture":ce.chess.inCheck()?"check":"move"))}Ve.sync(ce.chess),Ve.setHighlights(null,[],wn),ce.phase=i.end?"finished":"human",await ra()}finally{zt=!1,Jt()}}Ef(Ve,Dn);const gt=new W1(Bx,Jt,Dn,()=>Ve.skip());window.setInterval(Pd,250);Ve.sync(ce.chess);Jt();vf();cf();yf();const cu=new URLSearchParams(location.search).has("episode"),hu=pf(new URLSearchParams(location.hash.slice(1)).get("clip")??_f??"");if(!gt.active&&!vr&&hu)Id(hu);else if(!gt.active&&!vr&&(cu||ma==="cinema"||ma==="friend")){const i=new URL(location.href);if(i.searchParams.delete("mode"),i.searchParams.delete("episode"),history.replaceState(history.state,"",i),cu||ma==="cinema")ke("cinema").click();else{const e=ke("friend-back"),t=ke("create-room"),n=Qn.querySelector("h2"),s=[ke("difficulty").closest("label"),ke("new-game"),ke("cinema"),ke("pair"),kr,Fr,ke("resume-room")].filter(r=>!r.hidden);s.forEach(r=>r.hidden=!0),n.textContent=N("Play with a friend"),t.classList.add("primary"),t.lastChild.textContent=N("Create room"),e.hidden=!1,e.onclick=()=>{s.forEach(r=>r.hidden=!1),n.textContent="Funny Chess",t.classList.remove("primary"),t.lastChild.textContent=N("Play with a friend"),e.hidden=!0,t.focus()}}}!gt.active&&!vr&&ci.init().then(Jt);export{N as t};
