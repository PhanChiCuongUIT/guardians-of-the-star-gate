import{W as K}from"./three.module-BnOLmjhk.js";import{x as le,z as N,g as ce}from"./character-pattern-lstKpXA6.js";import{C as oe,s as j,$ as de,a0 as fe,a1 as pe,p as ae,a2 as me,P as ge,S as se,e as ie,M as R,a as B,a3 as he,D as ye,a4 as ue,B as ve,A as xe,c as we,y as be,X as Me,Y as H}from"./face-atlas-DfitOpSt.js";import{paintedSurface as Z}from"./painted-surface-pV1lFTXE.js";import{n as Se,r as ze,q as ke,t as Ae}from"./field-figures-qKYgCDGU.js";import{geometry as $}from"./geometry-DwggBFGv.js";const Pe=new Set("archer ashKnife ashShade clayBlade clayWard cloudTracker coalHammer corsair craterSeer dawnMarshal ferryGuard forgeHand ironWarden mage mistKnife reedHeron scarletLance waveBreaker".split(" ")),J=new Set(["waveBreaker","ironWarden","forgeHand","craterSeer"]);function Te(){const c=new j,h=new oe;let g="";return{shape:c,iris:h,fit(t){if(t===g)return;g=t;const i=le[t];if(!i){c.set(0,0,0,0);return}const r=i.tilt*Math.PI/180;c.set(1/(J.has(t)?1.18:Pe.has(t)?1.07:1.12),1/(i.eye*(J.has(t)?1.29:1.13)),Math.cos(r),Math.sin(r)),h.set(i.iris)}}}const De=`
  vec2 tile=pigmentUV*vec2(8.,5.);
  vec2 a=vec2(abs(fract(tile.x)-.5),1.-fract(tile.y)-rest.w)*512.-vec2(43.,-1.);
  float side=sign(fract(tile.x)-.5);
  vec2 eye=mat2(eyeShape.z,-eyeShape.w,eyeShape.w,eyeShape.z)*(a*eyeShape.xy);
  // A fixed pupil with moving catchlights. Use the original tile for distant eyes.
  float pixel=max(.36,length(fwidth(eye))*.55);
  if(eyeShape.x>0. && abs(eye.x)<36. && eye.y> -34. && eye.y<25.){
    float detail=1.-smoothstep(1.8,4.8,pixel);
    vec2 p=eye+vec2(1.,2.);
    float border=length(p*vec2(1.,.56));
    float irisMask=(1.-smoothstep(10.-pixel,10.+pixel,border))
       *smoothstep(-13.,-9.,eye.y)*(1.-smoothstep(14.,17.,eye.y));
    float pupil=length(p*vec2(1.,.44));
    float shade=smoothstep(-9.,10.,eye.y);
    vec3 dye=mix(eyeTint*.39,eyeTint*1.25+vec3(.13,.06,.025),shade);
    float crest=eye.y-9.+.066*p.x*p.x;
    dye+=vec3(.54,.35,.22)*(1.-smoothstep(.55,1.7+pixel,abs(crest)))*smoothstep(3.,7.,eye.y);
    dye=mix(vec3(.013,.006,.027),dye,smoothstep(3.4-pixel,3.8+pixel,pupil));
    vec2 hot=p-vec2(side*(-5.2+viewMatrix[0].z*2.4),-4.4+1.7*viewMatrix[1].z);
    vec2 cool=p-vec2(side*(5.6+viewMatrix[0].z*1.4),8.6);
    dye+=vec3(1.,.97,.92)*(1.-smoothstep(2.2-pixel,2.5+pixel,length(hot*vec2(1.,.69))));
    dye+=vec3(.83,.9,1.)*(1.-smoothstep(.95-pixel,1.4+pixel,length(cool*vec2(1.,.72))));
    pigment=mix(pigment,dye,irisMask*detail);
    if(rest.z>.001){
      // Follow the slanted outer lashes and cover their tips as the lid descends.
      float outer=smoothstep(11.,19.,eye.x);
      float top=-23.+.016*eye.x*eye.x-11.*outer;
      float lower=19.-.021*eye.x*eye.x+4.*outer;
      float fold=11.-.014*eye.x*eye.x-.07*eye.x;
      float stroke=mix(-17.+.023*eye.x*eye.x,fold,rest.z);
      float cover=smoothstep(-26.,-22.,eye.x)*(1.-smoothstep(31.,35.,eye.x))
        *smoothstep(top-3.,top,eye.y)*(1.-smoothstep(lower,lower+3.,eye.y));
      vec2 corner=vec2((floor(tile.x)+.5)/8.,(floor(tile.y)+1.-rest.w+.018)/5.);
      #ifdef GUARDIAN_SWATCH
        vec3 skinTone=texture2D(guardianPaint,(corner*vec2(8.,5.)-tileOrigin)*vec2(.4,1.)).rgb;
      #else
        vec3 skinTone=texture2D(facePaint,corner).rgb;
      #endif
      float close=smoothstep(.02,.18,rest.z);
      float wipe=max(smoothstep(.67,.95,rest.z),1.-smoothstep(stroke-1.4,stroke+1.4,eye.y));
      pigment=mix(pigment,skinTone,cover*close*wipe);
      float lash=1.-smoothstep(.55,1.6+pixel,abs(eye.y-stroke));
      pigment=mix(pigment,vec3(.021,.008,.025),close*lash*(1.-smoothstep(18.,24.,abs(eye.x))));
    }
  }
`;function Ce(){const c=new de(1,1,fe),h=new pe(1,1,{depthTexture:c,samples:4}),g=new ae,t=new me,i=new ge(2,2),r=new ie,o=new se({uniforms:{diffuse:{value:h.texture},zMap:{value:c},texel:{value:r}},vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      uniform sampler2D diffuse;
      uniform sampler2D zMap;
      uniform vec2 texel;
      varying vec2 coord;
      float gap(vec2 shift,float nearZ){
        float delta=(texture2D(zMap,coord+shift*texel).x-nearZ)*59.95;
        return smoothstep(.022,.067,delta);
      }
      void main(){
        vec4 paint=texture2D(diffuse,coord);
        float z=texture2D(zMap,coord).x;
        float outline=max(max(gap(vec2(1,0),z),gap(vec2(-1,0),z)),
                          max(gap(vec2(0,1),z),gap(vec2(0,-1),z)));
        float fine=max(max(gap(vec2(.72,.72),z),gap(vec2(-.72,.72),z)),
                       max(gap(vec2(.72,-.72),z),gap(vec2(-.72,-.72),z)));
        paint.rgb=mix(paint.rgb,paint.rgb*.17+vec3(.020,.008,.021)*paint.a,.76*outline+.21*fine);
        gl_FragColor=paint;
        #include <colorspace_fragment>
      }
    `,depthTest:!1,depthWrite:!1}),a=new R(i,o);return a.frustumCulled=!1,g.add(a),{draw(y,l,d){const{width:f,height:p}=y.domElement;h.setSize(f,p);const s=Math.max(1,Math.min(2.7,p*.0023));r.set(s/f,s/p);const v=y.getRenderTarget();y.setRenderTarget(h);try{y.render(l,d)}finally{y.setRenderTarget(v)}y.render(g,t)},dispose(){h.dispose(),o.dispose(),i.dispose()}}}const Q=new Map;function ee(c,h){var y;let g=0;for(const l of c.lights)g+=Math.max(1,l.indices.length-1);let t=h??new B,i=(y=t.getAttribute("position"))==null?void 0:y.data;const r=14;if(!i||i.count<g*4){h&&(t.dispose(),t=new B);const l=h?2**Math.ceil(Math.log2(Math.max(4,g))):g;i=new he(new Float32Array(l*4*r),r),h&&i.setUsage(ye);for(const[f,p,s]of[["position",3,0],["direction",3,3],["corner",2,6],["width",1,8],["ink",4,9],["dotMode",1,13]])t.setAttribute(f,new ue(i,p,s));const d=l*4>65535?new Uint32Array(l*6):new Uint16Array(l*6);for(let f=0;f<l;f++){const p=f*4,s=f*6;d[s]=d[s+3]=p,d[s+1]=p+1,d[s+2]=d[s+4]=p+2,d[s+5]=p+3}t.setIndex(new ve(d,1))}const o=i.array;let a=0;for(const l of c.lights){let d=Q.get(l.color);d||(d=new oe(l.color),Q.set(l.color,d));const f=l.indices,p=f.length===1;for(let s=0;s<Math.max(1,f.length-1);s++){const v=c.points[f[s]],m=c.points[f[s+1]??f[s]],n=m[0]-v[0],z=m[1]-v[1],k=m[2]-v[2];for(let w=0;w<4;w++){const P=w<2?v:m;o[a++]=P[0],o[a++]=P[1],o[a++]=P[2],o[a++]=n,o[a++]=z,o[a++]=k,o[a++]=w<2?-1:1,o[a++]=w===0||w===3?-1:1,o[a++]=l.radius*(p?.83:1.32),o[a++]=d.r,o[a++]=d.g,o[a++]=d.b,o[a++]=l.opacity,o[a++]=Number(p)}}}return i.clearUpdateRanges(),a&&i.addUpdateRange(0,a),i.needsUpdate=!0,t.setDrawRange(0,g*6),t}function Ue(){return new se({transparent:!0,side:we,forceSinglePass:!0,blending:xe,depthWrite:!1,vertexShader:`attribute vec3 direction;attribute vec2 corner;attribute float width,dotMode;attribute vec4 ink;
    varying vec2 uvStroke;varying float pointMode;varying vec4 pigment;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);
      vec2 d=(mat3(modelViewMatrix)*direction).xy;vec2 n=length(d)>.00001?normalize(vec2(-d.y,d.x)):vec2(1.,0.);
      p.xy+=width*mix(n*corner.y,corner,dotMode);
      gl_Position=projectionMatrix*p;uvStroke=corner;pointMode=dotMode;pigment=ink;
      pigment.a*=smoothstep(.09,.85,-p.z);}`,fragmentShader:`varying vec2 uvStroke;varying float pointMode;varying vec4 pigment;
    void main(){float d=mix(abs(uvStroke.y),length(uvStroke),pointMode);
      float halo=exp(-6.2*d*d)*(1.-smoothstep(.72,1.,d));float core=exp(-38.*d*d);
      float tip=mix(.72+.28*(1.-pow(abs(uvStroke.x),4.)),1.,pointMode);
      gl_FragColor=vec4(mix(pigment.rgb,vec3(1.,.91,.73),core*.21),pigment.a*halo*tip*.78);
      #include <colorspace_fragment>
    }`})}const te=new WeakMap;function re(c,h){const g=te.get(c);if(g)return g;const{position:t,toonInk:i}=c.attributes;let r=-1/0,o=1/0;for(let n=0;n<t.count;n++){const z=Math.floor(i.getX(n)/16);if(z!==4&&z!==7)continue;const k=t.getY(n);r=Math.max(r,k),o=Math.min(o,k)}const a=r-o,y=a>.45&&a<1.12,l=y?r-.118*a:h-.195,d=y?o+.554*a:l-.29;let f=0,p=0,s=0,v=0;for(let n=0;n<t.count;n++){const z=Math.floor(i.getX(n)/16);if(z!==4&&z!==7)continue;const k=Math.abs(t.getX(n)),w=t.getY(n);Math.abs(w-l)<.05&&(f+=k,s++),Math.abs(w-d)<.045&&(p+=k,v++)}const m=[s?f/s:.25,l,v?p/v:.32,d];return te.set(c,m),m}let Le;function Ie(c,h=!1,g=!1){const t=c?new K({canvas:c,alpha:!0,antialias:!0}):Le??(Le=new K({alpha:!0,antialias:!0})),i=new ae,r=new be,o=h?{guardianPaint:{value:null},tileOrigin:{value:new ie}}:void 0,a=new j(0,0,0,0),y=new j,l=new j,d=new j,f=new j,p=!g&&N()?{...Te(),curves:De}:void 0,s=g?Z(!1,void 0,void 0,void 0,!0):Z(!0,o,void 0,{eyes:p,glance:a,leftArm:y,rightArm:l,pivots:d,wristCue:f,vertex:Ae});s.transparent=!0,s.forceSinglePass=!!c;const v=Ue(),m=new R(new B,s),n=new R(new B,v);n.frustumCulled=!1,n.renderOrder=3,i.add(m,n,new Me(16774891,14798777,2.1));const z=new H(16770248,2.12),k=new H(13035519,1.65),w=new H(15855615,.78);w.position.set(2,1,4),i.add(w),z.position.set(-2.5,4,3.2),k.position.set(2.8,2,-2.4),i.add(z,k);let P;const A=new Map,ne=(g&&!c?16:48)*1024*1024,V=m.geometry,E=n.geometry;let W,G=0;const Y=e=>{e.body.dispose(),e.fx.dispose(),G-=e.bytes};function F(e){if(!o)return;o.guardianPaint.value=(e==null?void 0:e.texture)??null;const b=(e==null?void 0:e.slot)??0;o.tileOrigin.value.set(b%8,4-Math.floor(b/8))}return{setPaint:F,motion(e,b,u,D=0,x=0,_=0,C=!1,M,U=!1,L=!1,T=0,I=0,O=!1){if(g)return!1;p==null||p.fit(e),Se(s,e,b,u,D,x,_,C,u===1&&M===void 0,1,L?1:0,0,0,0,T,I);const S=u&&M!==void 0?ze(e,M,U,O):void 0;if(S){const X=m.geometry,q=ke(X);a.set(S.yaw,S.pitch,S.weight,q),y.set(...S.left),l.set(...S.right),f.set(...S.wrists),d.fromArray(re(X,q))}else a.set(0,0,0,0);return!!S},bindPrepared(e,b){W=e,m.geometry=e,n.visible=!1,F(b)},warm(e){const b=new R(e,s);return t.compileAsync(b,r,i)},pose(e,b){var D;e=(ce()?"anime/":"normal/")+e;let u=A.get(e);if(u)A.delete(e);else{const{mesh:x,height:_,radius:C}=b(),M=$(x,void 0,!o),U=x.lights.length>0,L=U?ee(x):new B;let T=0;for(const I of[M,L]){const O=new Set(Object.values(I.attributes).map(S=>S.array.buffer));for(const S of O)T+=S.byteLength;T+=((D=I.index)==null?void 0:D.array.byteLength)??0}u={body:M,fx:L,lit:U,height:_,radius:C,bytes:T},G+=T}for(A.set(e,u);G>ne&&A.size>1;){const x=A.keys().next().value;Y(A.get(x)),A.delete(x)}return m.geometry=u.body,n.geometry=u.fx,n.visible=u.lit,u},update(e){m.geometry!==W&&m.geometry.dispose(),m.geometry=$(e),W=void 0,n.geometry.dispose(),n.visible=e.lights.length>0,n.visible&&(n.geometry=ee(e))},paint(e,b,u,D,x){const{yaw:_,pitch:C,zoom:M,x:U,y:L}=b;if(r.left=-U/M,r.right=(u-U)/M,r.top=L/M,r.bottom=(L-D)/M,r.near=.05,r.far=60,r.updateProjectionMatrix(),r.position.set(25*Math.sin(_)*Math.cos(C),25*Math.sin(C),25*Math.cos(_)*Math.cos(C)),r.lookAt(0,0,0),(t.domElement.width!==e.canvas.width||t.domElement.height!==e.canvas.height)&&t.setSize(e.canvas.width,e.canvas.height,!1),x){const T=e.canvas.width,I=Math.round(x[0]*T);t.setScissor(I,0,Math.round(x[1]*T)-I,e.canvas.height),t.setScissorTest(!0)}try{N()&&M>280&&m.geometry.hasAttribute("faceUV")?(P??(P=Ce()),P.draw(t,i,r)):t.render(i,r)}finally{x&&t.setScissorTest(!1)}c||e.drawImage(t.domElement,0,0,u,D)},dispose(){A.size?(A.forEach(Y),A.clear()):(m.geometry!==W&&m.geometry!==V&&m.geometry.dispose(),n.geometry!==E&&n.geometry.dispose()),P==null||P.dispose(),V.dispose(),E.dispose(),c&&(t.dispose(),t.forceContextLoss()),s.dispose(),v.dispose(),t.renderLists.dispose()}}}const Oe=Object.freeze(Object.defineProperty({__proto__:null,armPivots:re,modelStudio:Ie},Symbol.toStringTag,{value:"Module"}));export{ee as a,Ue as g,Ie as m,Oe as p};
