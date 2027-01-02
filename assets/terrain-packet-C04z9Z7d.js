import{m as B,c as D,b as W,M as b,z as j,r as G,C as r,E as V,H as E,J as H,K as O,Q as R,T as I,U as J,S as K,W as Q,X,Y as _,V as L,a as Y,B as q,t as N}from"./face-atlas-DXoRYmTr.js";import{l as Z}from"./battlefield-art-2xFrUkoS.js";function re(t,e,a){const f={value:0},c=new B({vertexColors:!0,side:D});c.onBeforeCompile=g=>{g.uniforms.breeze=f,g.vertexShader=`uniform float breeze;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float weight=clamp(position.y,0.,2.6);
     float phase=position.x*.65+position.z*.41;
     transformed.x+=weight*(.023*sin(breeze*1.53+phase)+.013*sin(breeze*2.98+phase*1.7));
     transformed.z+=weight*.018*cos(breeze*1.37+phase);
   `)};const l=new W({vertexColors:!0,transparent:!0,depthWrite:!1,side:D}),o=new b(e.foliage,c),p=new b(e.accents,l);o.castShadow=!0,o.receiveShadow=!0;const m=new j(.32),n=new G({color:"#77dbd4",emissive:"#186763",specular:"#f5ffe3",shininess:65,flatShading:!0}),d=new b(m,n);d.position.set(...e.coreAt),d.scale.set(1,2.05,1);const i=e.landmark?new b(e.landmark,c):void 0;return i&&(i.position.set(...e.landmarkAt),t.add(i)),t.add(o,p,d),{update(g){const s=a?0:g;i&&(e.region===19?i.rotation.z=s*.34:e.region===17?i.rotation.z=.1*Math.sin(1.7*s):e.region===18?i.position.y=e.landmarkAt[1]+.12*Math.sin(1.3*s):i.rotation.y=s*(e.region===16?.62:.24)),f.value=s,l.opacity=.58+.21*Math.sin(s*1.55),d.position.y=.93+.055*Math.sin(s*1.7),d.rotation.y=.38+s*.45},dispose(){i&&(t.remove(i),i.geometry.dispose()),t.remove(o,p,d),c.dispose(),l.dispose(),n.dispose(),e.foliage.dispose(),e.accents.dispose(),m.dispose()}}}const $=[["#338ad2","#ffe5b4","#fff1ce"],["#2d92a9","#fff3c7","#fffae0"],["#423452","#fb9562","#ffcc84"],["#275194","#daaeaa","#ffd1a4"],["#477abf","#ffe4bc","#fffbe4"],["#287dba","#ffd699","#ffebbf"],["#2367b3","#daf7ff","#fffefd"],["#356a87","#b1d5c5","#f5ddba"],["#368bb7","#ffefb6","#fffad2"],["#292860","#b5b1ec","#f4deff"],["#103865","#6ed5ce","#bcfdef"],["#442842","#f77842","#ffaf6a"],["#875876","#ffbd7f","#ffdeb1"],["#221d45","#c36c6d","#f7965c"],["#0e1646","#5976ba","#9b96ed"],["#1684b6","#ffdab6","#fff3c7"],["#5097c3","#ffdda1","#fff5ce"],["#546780","#f8bc78","#fed09a"],["#483664","#fdaa71","#ffda88"],["#171e54","#9793d9","#eecaff"]];function ie(t,e,a,f,c,l){const[o,p,m]=$[e.region-1],n=e.night>.5,d=new r(p);t.fog=new V(d,Math.max(9,f*.75),f+49);const i=ee(t,a,f,n,c),g=Z(438),s=new Uint8Array(256*256);for(let h=0;h<s.length;h++)s[h]=Math.floor(g()*256);const u=new E(s,256,256,H);u.wrapS=u.wrapT=O,u.generateMipmaps=!0,u.magFilter=R,u.minFilter=I,u.needsUpdate=!0;const w=new b(new J(110,32,16),new K({side:Q,depthWrite:!1,uniforms:{mist:{value:d},topColour:{value:new r(o)},edge:{value:new r(m)},night:{value:e.night},storm:{value:0},grain:{value:u},time:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
   varying vec3 dir;
   uniform vec3 topColour,mist,edge;
   uniform sampler2D grain;
   uniform float night,time,storm;
   float noiseAt(vec2 p){return texture2D(grain,p/256.).r;}
   void main(){
     vec3 d=normalize(dir);
     float h=max(0.,d.y);
     vec3 sky=mix(mist,topColour,1.-exp(-h*4.6));
     vec2 uv=d.xz/(h+.14)*vec2(1.8,3.2)+vec2(time*.014,0.);
     float cloud=.53*noiseAt(uv)+.26*noiseAt(uv*2.21)+.14*noiseAt(uv*4.8)+.07*noiseAt(uv*10.2);
     float vapour=smoothstep(.44-storm*.22,.73-storm*.18,cloud)*smoothstep(.03,.26,h);
     sky=mix(sky,edge,vapour*(.83-.42*night+.12*storm));
     float disc=distance(d,normalize(vec3(-.86,.57,-.53)));
     sky+=edge*(1.-storm)*(.54*exp(-6.*disc)+.18*exp(-2.2*disc));
     sky=mix(sky,vec3(1.,.98,.84),(1.-storm)*(1.-smoothstep(.064,.068,disc)));
     vec2 grid=d.xz/(1.+h)*162.;
     float star=step(.982,noiseAt(floor(grid)+.5))*(1.-smoothstep(.035,.166,length(fract(grid)-.5)));
     sky+=vec3(star*night*(1.-storm)*smoothstep(.08,.4,h));
     gl_FragColor=vec4(sky,1.);
     #include <colorspace_fragment>
   }`}));t.add(w);const S=new r(o),z=new r(p),A=new r(m);e.hour==="day"&&e.biome==="water"&&(S.lerp(new r("#319bdd"),.7),z.lerp(new r("#b5fbef"),.67)),(e.hour==="dawn"||e.hour==="dusk")&&(S.lerp(new r(e.hour==="dawn"?"#998bd4":"#8d5189"),.52),z.lerp(new r(e.hour==="dawn"?"#ffb8a0":"#ff9347"),.66),A.lerp(new r("#ffe1b3"),.64));const P=new r("#161b49"),k=new r(e.dry?"#874835":"#425573"),F=new r("#6272ab"),T=new r("#adb5e4"),y=w.material.uniforms;let C=0;return{sky:w,grain:u,update(h){const{storm:x,night:M,wind:U}=h;y.night.value=M,y.storm.value=x,c||(y.time.value+=Math.max(0,l.value-C)*U),C=l.value,y.topColour.value.copy(S).lerp(P,M).lerp(k,x*.67),y.edge.value.copy(A).lerp(T,M).lerp(k,.87*x),d.copy(z).lerp(F,.91*M).lerp(k,.85*x),t.fog.color.copy(d),i.shade(h)},dispose(){w.geometry.dispose(),w.material.dispose(),u.dispose(),i.dispose()}}}function ee(t,e,a,f,c){const l=new X(f?"#c9dafa":"#fff8e4","#a1a3bd",1.4);t.add(l);const o=new _(f?"#f9e2f9":"#ffebc2",2.18);o.position.copy(e).add(new L(-24,32,-13)),o.target.position.copy(e),t.add(o,o.target);const p=new _("#bedcf3",.49);p.position.set(6,5,8),t.add(p),o.castShadow=!0;const m=a+4,n=o.shadow;Object.assign(n.camera,{left:-m,right:m,top:m,bottom:-m,near:.5,far:91}),n.camera.updateProjectionMatrix();const d=c?1024:2048;n.mapSize.set(d,d),n.normalBias=.025,n.bias=-32e-5,n.radius=2,n.autoUpdate=!1,n.needsUpdate=!0;const i=new r("#ffebc2"),g=new r("#a5bdff");return{dispose:()=>n.dispose(),shade({night:s,storm:u}){o.color.copy(i).lerp(g,s),o.intensity=2.18-1.04*s-.52*u,l.intensity=1.4-.41*s-.12*u,n.intensity=.88-.4*u}}}function se(t,e){t.onBeforeCompile=a=>{a.uniforms.grain={value:e},a.vertexShader=`varying vec3 terrainPoint;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 terrainPoint=position;`),a.fragmentShader=`varying vec3 terrainPoint; uniform sampler2D grain;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 p=terrainPoint.xz+terrainPoint.y*vec2(.41,1.35);
     float wash=texture2D(grain,p*.011).r*.52+texture2D(grain,p*.048).r*.31+texture2D(grain,p*.223).r*.17;
     float veins=smoothstep(.28,.31,wash)-smoothstep(.31,.34,wash);
     diffuseColor.rgb*=(.74+.54*wash-.13*veins);
   `)}}function v({entries:t,bounds:e}){const a=new Y;for(const{name:f,array:c,itemSize:l,normalized:o}of t){const p=new q(c,l,o);f==="index"?a.setIndex(p):a.setAttribute(f,p)}return e&&(a.boundingSphere=new N(new L().fromArray(e.center),e.radius)),a}function ne(t){const{ground:e,water:a,foliage:f,accents:c,floor:l,landmark:o,...p}=t,m=new b(v(l),new B({vertexColors:!0}));return m.receiveShadow=!0,{...p,ground:v(e),water:v(a),foliage:v(f),accents:v(c),floor:m,landmark:o&&v(o)}}export{ee as a,re as l,se as s,ne as u,ie as v};
