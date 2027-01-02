var Be=Object.defineProperty;var De=(e,t,o)=>t in e?Be(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var L=(e,t,o)=>De(e,typeof t!="symbol"?t+"":t,o);import{f as oe}from"./face-fits-ucOoS_XG.js";import{p as se,q as ae,t as ee,v as Ge,B as Ie,r as ve}from"./bow-release-DZRHIxht.js";import{t as Ce}from"./tower-cycle-BTcEhnF5.js";import{A as He}from"./interface-kit-Dhj3XEZc.js";import"./regional-bosses-CDFAMgUX.js";import{m as Re,h as re,n as Ke,o as Le,p as qe,q as Ee,g as Ye,r as Ze}from"./foe-body-BrO1VJnI.js";import{a as Oe}from"./arsenal-C61GOXoO.js";import{r as Qe}from"./weapon-paths-BFVh51K5.js";const Ue={cuff:[[.44,.93,.85,-.03],[.32,1.27,.85,.05]],listen:[[-.06,.07,0,.1],[.37,1.81,.42,.16]],horizon:[[.21,.64,.53,.08],[1.05,1.13,.49,.13]],loosen:[[-.17,.2,0,.33],[.18,.39,-.12,.49]],inspect:[[-.09,.1,.1,.08],[.44,1.18,.51,.18]],breathe:[[.04,.46,-.25,.34],[.04,.46,-.25,.34]],salute:[[-.05,.06,0,.04],[.47,1.38,.84,.06]],offer:[[.19,.66,.46,.09],[.63,.67,-.06,.26]],stretch:[[-.16,.28,.1,.12],[.53,.5,-.18,.85]],compose:[[.32,1.13,.59,.08],[.39,1.4,.66,.1]],signal:[[.06,.2,.12,.12],[.32,1.68,-.13,.48]],measure:[[.31,.83,.32,.09],[.61,.93,.27,.14]]},Ve={cuff:[-.04,.08,.16,-.03,-.062],listen:[.03,-.08,-.07,.07,.036],horizon:[.05,-.08,.13,.04,.031],loosen:[-.17,.11,-.08,.15,-.047],inspect:[-.09,.12,.17,.02,-.056],breathe:[.12,-.08,-.07,.13,.067],salute:[.05,-.05,-.08,.06,-.064],offer:[.08,-.15,-.07,.07,.046],stretch:[.12,-.11,.03,.13,.056],compose:[-.05,.04,.09,-.03,-.046],signal:[.05,-.04,.22,.04,.038],measure:[.08,-.09,-.15,.03,.023]},Xe={cuff:[.114,-.091,.118],listen:[-.086,-.074,-.033],horizon:[-.147,.081,.057],loosen:[.023,.065,.149],inspect:[.141,-.076,.087],breathe:[-.061,.079,-.05],salute:[-.102,-.068,.055],offer:[-.155,.102,-.095],stretch:[-.121,.121,.055],compose:[.082,-.084,.074],signal:[-.099,.087,.119],measure:[.096,.052,-.112]},_e={hazelScout:["listen","horizon","cuff","signal"],archer:["measure","salute","horizon","loosen"],nightBow:["listen","cuff","measure","horizon"],silkArrow:["cuff","stretch","signal","compose"],sunHeron:["horizon","compose","offer","breathe"],reedHeron:["stretch","measure","horizon","inspect"],mirrorTwin:["inspect","compose","measure","signal"],corsair:["signal","horizon","loosen","measure"],cloudTracker:["horizon","listen","inspect","cuff"],ferryGuard:["salute","horizon","inspect","signal"],lotusGuard:["compose","salute","offer","breathe"],clayWard:["loosen","cuff","salute","breathe"],ironWarden:["cuff","salute","loosen","inspect"],waveBreaker:["horizon","signal","cuff","loosen"],ashKnife:["stretch","inspect","listen","loosen"],mistKnife:["listen","inspect","stretch","horizon"],veilDancer:["offer","stretch","compose","inspect"],blade:["inspect","cuff","salute","measure"],ashShade:["loosen","inspect","horizon","cuff"],clayBlade:["stretch","loosen","cuff","inspect"],dawnMarshal:["salute","signal","horizon","cuff"],duneLancer:["horizon","stretch","salute","measure"],harborPike:["signal","loosen","inspect","salute"],scarletLance:["salute","measure","loosen","horizon"],coalHammer:["inspect","loosen","cuff","stretch"],forgeHand:["loosen","stretch","measure","cuff"],snowSinger:["listen","compose","breathe","offer"],lakeReed:["compose","listen","offer","inspect"],tideSinger:["breathe","signal","listen","compose"],emberSinger:["signal","measure","compose","listen"],herbAide:["offer","inspect","listen","breathe"],herbalist:["inspect","offer","compose","breathe"],mage:["measure","signal","inspect","stretch"],jadeSeer:["compose","measure","inspect","horizon"],mistCaller:["breathe","offer","listen","horizon"],craterSeer:["measure","inspect","horizon","salute"],constellation:["horizon","measure","compose","signal"]},$e=3.9;function jt(e,t,o=!1,a=!1){const s=oe[e];if(!s||t<0||!Number.isFinite(t))return;const r=5+s.slot*17%46*.1,n=3.1,p=o?$e:r+n,g=t%p-(o?0:r);if(g<=0||g>=n)return;const i=(G,I)=>{const K=Math.max(0,Math.min(1,(g-G)/(I-G)));return K*K*K*(10+K*(6*K-15))},h=Math.floor(t/p),f=(h%2?1:-1)*Math.sign(se(e,!1)[2]),m=_e[e],k=h%m.length,l=a?"salute":m[k],W=Ue[l],y=i(.12,.97)-i(1.81,2.84),x=l==="cuff"||l==="inspect"||l==="compose",{timing:F,carry:z,plant:T}=ae(e,!1),w=.106-.75*F,d=i(1.03,1.34)-i(1.55,1.93),v=i(1.47,1.82)-i(1.98,2.48),j=l==="horizon"||l==="signal"||l==="offer",[M,C,P,c,u]=Ve[l],b=i(.02,.36)-i(.36,.79),S=l==="signal"||l==="cuff"?d-v+.58*(i(1.88,2.15)-i(2.15,2.49)):l==="loosen"||l==="breathe"?d-.57*v:v-.27*d,[D,N,H]=Xe[l],R=i(.59+w,1.27+w)-i(1.95+w,2.91),O=i(.26,.69)-i(.69,1.21),Y=D*R+H*S-.051*O,Q=N*R+.042*(v-d)+.018*z*(i(.41,1.08)-i(2.06,2.84)),B=l==="breathe"||l==="compose"||l==="cuff",me=B?D*R*.69+.04*v:-.037*R+.025*O,ue=B?N*R*.62:-.03*S,Se=f<0?[Y,Q,me,ue]:[me,ue,Y,Q],pe=G=>{const I=G?w:.21+w+.055*z,K=i(.05+I,1.02+I)-i(1.77+I,2.81+I*.5),ge=i(.22+I,1.21+I)-i(1.9+I,2.89+I*.4),U=G?d:v,[Ae,Fe,Te,Ne]=W[G?1:0],V=G&&j?v:0,we=l==="breathe"?.11*v:0,ye=l==="cuff"?e==="coalHammer"?.24:.05:0,X=G?S:l==="breathe"||l==="cuff"?.72*S:-.24*S;return[(Ae+ye)*K+.11*V+.06*z*U-we+M*X-(G?.09:.042)*b,Fe*ge+U*(G?.092:-.032)-.09*V+C*X+.044*b,(Te-ye*.85)*ge+.055*V-.045*z*U+P*X,Ne*K+U*(l==="signal"?.15:.032)+.11*V+we+c*X+.031*b]},We=i(0,1.21)-i(2,n),je=i(1.1,1.67)-i(1.67,2.39),Pe=l==="horizon"?-.23*v:l==="listen"?-.12*v:.066*z*v;return{name:l,left:pe(f<0),right:pe(f>0),wrists:Se,yaw:f*((.28+.041*(s.slot%4))*y+Pe+.052*b)*(l==="horizon"?-1:1),pitch:(x?-.19:l==="breathe"?.16:l==="horizon"?.11:-.045)*y-(l==="salute"?.16:l==="listen"?.107:.063)*je+.039*v+u*S,weight:f*(We*(.92+.17*T)+.085*z*(d-v)-.14*b+.082*S)}}const be=new WeakMap;function Pt(e){const t=be.get(e);if(t!==void 0)return t;const{toonInk:o,position:a}=e.attributes;let s=1/0;if(o)for(let r=0;r<o.count;r++)Math.floor(o.getX(r)%16/2)===4&&(s=Math.min(s,a.getY(r)));return Number.isFinite(s)||(s=1.61),be.set(e,s),s}const At=`
  if(glance.w>0.){
    vec3 posedNormal=objectNormal;
    float part=floor(toonInk/16.);
    float jaw=glance.w;
    float lean=glance.z;
    float y=position.y;
    if(part==4.||part==7.){
      float side=sign(position.x);
      vec4 cue=side<0.?leftArm:rightArm;
      // Skin at the clavicle stays welded. Curl around the elbow before
      // turning the entire arm. Taper weights across the two joint creases.
      vec3 shoulder=vec3(side*pivots.x,pivots.y,0.);
      vec3 elbow=vec3(side*pivots.z,pivots.w,.012);
      // Use distance along the forearm, not vertical height. The wrist
      // leads the elbow, so a horizontal cut assigns different amounts
      // of curl to opposite sides of the very same cross section.
      vec3 axis=normalize(vec3(side*.142,-1.,side<0.?.270:.370));
      float station=dot(position-elbow,axis);
      float lower=smoothstep(-.114,-.008,station);
      float roll=1.-smoothstep(shoulder.y-.17,shoulder.y+.012,y);
      float bend=cue.y*lower, across=side*cue.z*lower;
      float swing=cue.x*roll, wide=side*cue.w*roll;
      vec3 v=transformed-elbow;
      // Both the cuff and the palm use a rigid rotation about the wrist.
      // Fade into the lower forearm only, never across the knuckles.
      float lengthArm=pivots.y-pivots.w;
      vec3 hinge=axis*(.8*lengthArm);
      float distal=smoothstep(.285,.655,station/lengthArm);
      vec2 angles=(side<0.?wristCue.xy:wristCue.zw)*distal;
      vec2 C=cos(angles),S=sin(angles);
      mat2 flexM=mat2(C.x,-S.x,S.x,C.x);
      mat2 fanM=mat2(C.y,side*S.y,-side*S.y,C.y);
      v-=hinge;
      v.yz=flexM*v.yz; posedNormal.yz=flexM*posedNormal.yz;
      v.xy=fanM*v.xy; posedNormal.xy=fanM*posedNormal.xy;
      v+=hinge;
      // Supinate progressively along the radius. The whole palm is
      // distal to this zone so it rotates intact, even in a high salute.
      float twist=side*(.37*cue.y-.56*cue.z+.23*cue.w)*
        smoothstep(.045,.20,station);
      mat2 twistM=mat2(cos(twist),-sin(twist),sin(twist),cos(twist));
      vec2 center=(axis*station).xz;
      v.xz=center+twistM*(v.xz-center); posedNormal.xz=twistM*posedNormal.xz;
      mat2 bendM=mat2(cos(bend),-sin(bend),sin(bend),cos(bend));
      v.yz=bendM*v.yz; posedNormal.yz=bendM*posedNormal.yz;
      mat2 acrossM=mat2(cos(across),sin(across),-sin(across),cos(across));
      v.xz=acrossM*v.xz; posedNormal.xz=acrossM*posedNormal.xz;
      v+=elbow-shoulder;
      mat2 swingM=mat2(cos(swing),-sin(swing),sin(swing),cos(swing));
      v.yz=swingM*v.yz; posedNormal.yz=swingM*posedNormal.yz;
      mat2 wideM=mat2(cos(wide),sin(wide),-sin(wide),cos(wide));
      v.xy=wideM*v.xy; posedNormal.xy=wideM*posedNormal.xy;
      transformed=v+shoulder;
    }
    // Carry every knuckle and the cuff together. A height gradient
    // across the wrist here would change its thickness during a lean.
    bool limb=part==4.||part==7.;
    float torso=part==3.||limb?1.:smoothstep(.12,jaw*.83,y);
    float head=part==3.||part==4.||part==7.?0.:smoothstep(jaw-.11,jaw+.014,y);
    float turn=glance.x*head+.055*lean*torso;
    float tilt=glance.y*head;
    vec2 base=vec2(jaw-.012,0.);
    mat2 tiltM=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt));
    transformed.yz=base+tiltM*(transformed.yz-base); posedNormal.yz=tiltM*posedNormal.yz;
    mat2 turnM=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
    transformed.xz=turnM*transformed.xz; posedNormal.xz=turnM*posedNormal.xz;
    #ifndef FLAT_SHADED
      vNormal=normalize(normalMatrix*posedNormal);
    #endif
    transformed.x+=.046*lean*torso;
    transformed.y-=.009*abs(lean)*torso;
    if(limb){
      float loose=1.-smoothstep(pivots.w+.02,pivots.y,y);
      transformed.x-=.025*lean*loose;
      transformed.z+=.042*lean*sign(position.x)*loose;
    }
  }
`,ze={hazelScout:[106,101,96,101],archer:[101,99,101,96],nightBow:[103,96,107,89],silkArrow:[107,102,94,99],sunHeron:[101,85,106,92],reedHeron:[98,89,93,91],mirrorTwin:[104,98,105,96],corsair:[97,109,108,107],cloudTracker:[102,103,90,102],ferryGuard:[99,98,81,82],lotusGuard:[97,103,90,86],clayWard:[100,95,84,84],ironWarden:[96,99,84,91],waveBreaker:[94,104,90,98],ashKnife:[108,117,89,114],mistKnife:[106,110,101,108],veilDancer:[105,104,111,104],blade:[104,108,103,100],ashShade:[102,107,87,109],clayBlade:[100,104,93,94],dawnMarshal:[95,102,83,96],duneLancer:[105,113,96,103],harborPike:[101,104,91,97],scarletLance:[99,111,92,107],coalHammer:[98,100,85,96],forgeHand:[94,107,89,102],snowSinger:[104,79,86,80],lakeReed:[102,89,95,87],tideSinger:[105,94,102,91],emberSinger:[106,102,107,101],herbAide:[107,96,96,90],herbalist:[101,92,98,96],mage:[100,94,97,92],jadeSeer:[102,84,90,84],mistCaller:[101,90,103,85],craterSeer:[95,86,88,81],constellation:[100,88,99,90]},Je={tempo:1,lean:1,transfer:1,drive:1,shoulder:1,lane:0};function et(e){const[t,o,a,s]=ze[e],r=Re(e);return{tempo:t*.01,lean:o*(r?.0109:.0093),transfer:a*(r?.0076:.0116),drive:s*(r?.011:.0094),shoulder:s*(r?.0121:.0089),lane:e==="snowSinger"?0:r?.018:-.011}}const tt=new Map(Object.keys(ze).map(e=>[e,et(e)])),fe=e=>tt.get(e)??Je;function Ft(e,t,o,a){const s=fe(e),r=t>=.5,n=s.lean*(a?.101:.168);return{sprint:r,angle:(t-Number(r))*n-.018*o*s.shoulder}}function ot(e,t,o,a,s,r,n){const p=fe(e),g=a+s,i=Math.abs(Math.sin(t))**3,h=p.transfer*Math.sin(t-.49)*(g+.58*o),f=p.shoulder*Math.sin(t-.43)*(.076*a+.046*s+.033*o),m=p.lean*(a*(.149+.011*Math.cos(2*t-.55))+s*(.343-.023*i)+o*.022),k=a*(.041*i-.016)+s*(.027*i-.111)-.006*o*Math.cos(2*t-.34);r.set(m,k,h,f),n.set(p.drive,p.shoulder,.028*s*p.transfer,p.lane)}const xe={bow:[-.27,.135,.036,1.4],spear:[.24,.09,.05,1.18],blade:[.19,-.092,.034,1.51],greatsword:[-.18,.076,.054,.89],shield:[-.15,.18,.062,1.04],hammer:[.13,.08,.056,.95],staff:[-.12,.035,.009,.76],baton:[.18,.146,.023,1.33],flute:[-.105,.165,.011,1.03],daggers:[.21,.105,.071,1.69]};function Me(e,t){const o=oe[e],a=re[e];if(!o||!a)return t;const s=ae(e,!1),r=t*xe[a.weapon][3]*(1+s.timing+.006*se(e,!1)[0])+o.slot*.91,n=a.build==="heavy"?.33:a.weapon==="daggers"?.1:a.build==="light"?.15:.23;return r+n*Math.sin(r*1.36+o.slot*.21)}function st(e,t,o,a,s=!1){const r=oe[e],n=re[e];if(!o||!r||!n)return a.set(0,0,0,0);const[p,g,i]=xe[n.weapon],h=ae(e,!1),f=se(e,!1),m=Me(e,t),k=m*.26,l=Math.floor(k)%3,W=Math.sin(Math.PI*k)**4,y=Math.sin(m),x=Math.max(0,Math.sin(.53*m-.6))**4,F=l===0?W:0,z=l===1?W:0,T=l===2?W:0,w=o*(.88+r.slot%5*.055),d=n.weapon==="hammer"||n.weapon==="shield"||n.weapon==="greatsword",v=n.weapon==="spear"||n.weapon==="bow",j=d?z:v?F:T,M=j*Math.sin(m*1.634+.64),C=j*Math.sin(m*1.634-.73),P=Math.sin(m-.49+.51*h.carry),c=(f[4]*.36+h.elevation*.92)*Ge,u=h.bank*.006+f[2]*.002,b=k-Math.floor(k),A=ee((b-.06)/(.54-h.timing))-.63*ee((b-.53)/.47),S=A*(l===1?1:l===0?.62:-.47),D=A*(v?.042:d?-.051:n.weapon==="daggers"?.062:.034),N=w*(p*(.78+.22*y+.36*T+.16*S)+.064*x+(v?.036:.057)*M+u*(1+.65*P)),H=n.weapon==="bow"&&!s,R=e==="corsair"?.29:e==="mirrorTwin"?.235:.177;return a.set(H?o*R-.46*N:N,w*(g*(.68+.38*y+.52*F)+.071*x+(d?.064:.044)*C-c*(1+.33*P)+D),w*i*(.86+.26*Math.sin(m+.47)+.42*z+(d?.32:.18)*M+.19*h.plant+.12*S),o*(.042*P+u+(r.slot%2?1:-1)*(.067*x-.034*z+.028*M+.02*S)))}const at={ferryGuard:[1.387,1.64],ashKnife:[1.24,1.469],herbAide:[1.351,1.6],lotusGuard:[1.496,1.737],duneLancer:[1.472,1.727],snowSinger:[1.481,1.734],clayWard:[1.337,1.603],lakeReed:[1.346,1.65],mistKnife:[1.336,1.599],coalHammer:[1.395,1.638],jadeSeer:[1.253,1.522],harborPike:[1.475,1.736],herbalist:[1.38,1.61],mage:[1.416,1.659],scarletLance:[1.525,1.799],ironWarden:[1.499,1.796],blade:[1.355,1.606],mistCaller:[1.465,1.759],forgeHand:[1.477,1.743],emberSinger:[1.356,1.615],ashShade:[1.51,1.772],craterSeer:[1.437,1.722],waveBreaker:[1.435,1.691],tideSinger:[1.345,1.611],constellation:[1.481,1.745],veilDancer:[1.377,1.644]},rt=e=>1+ae(e,!1).timing+.004*se(e,!1)[1];class nt{constructor(){L(this,"id","");L(this,"time",0);L(this,"x",0);L(this,"z",0);L(this,"vx",0);L(this,"vz",0)}apply(t,o,a,s,r,n){const p=a-this.time,g=t[20]+r,i=t[21]+n;if(this.id!==o||p<0||p>.25)this.id=o,this.vx=0,this.vz=0,this.x=g,this.z=i;else if(p>0){const h=15+3*s,f=19+4*s,m=Math.exp(-h*p),k=m*Math.cos(f*p),l=m*Math.sin(f*p)/f,W=f*f+h*h,y=this.x-g,x=this.z-i;this.x=g+(k+h*l)*y+l*this.vx,this.z=i+(k+h*l)*x+l*this.vz,this.vx=(k-h*l)*this.vx-W*l*y,this.vz=(k-h*l)*this.vz-W*l*x}this.time=a,t[20]=Math.min(.099,Math.max(-.099,this.x)),t[21]=Math.min(.097,Math.max(-.05,this.z))}}function Tt(e,t,o,a,s=0,r=0,n=0,p=!1,g=!0,i=1,h=0,f=0,m=0,k=0,l=0,W=0){var D;const y=oe[t],x=t,F=p?Math.min(1,Math.abs(o)*1.32):1;st(t,o,g?a*F:0,e.userData.guard,p);const z=e.userData.rest,T=e.userData.pace,w=e.userData.gaitFit;if(!y){z.set(0,0,0,0),T.set(0,0,0,0),w.set(0,0,0,0);return}const d=p?o:o*rt(t)+y.slot*.417,v=(d+.55)%4.63,j=v<.087?v/.087:Math.max(0,1-(v-.087)/.126);z.set(d,a,p?0:j*j*(3-2*j)*Math.min(1,a*1.4),(508-504*y.eyeline)/512);const M=re[x],C=M==null?void 0:M.weapon,P=at[x];w.set((P==null?void 0:P[0])??1.36,(P==null?void 0:P[1])??1.62,Math.max(0,h-r-n),(M==null?void 0:M.build)==="heavy"?.76:(M==null?void 0:M.build)==="light"?1.12:1),w.z||r||n?ot(t,s,w.z,r,n,e.userData.strideBody,e.userData.strideArms):(e.userData.strideBody.set(0,0,0,0),e.userData.strideArms.set(1,1,0,0));const c=e.userData.poseWave,{sin:u,cos:b}=Math,A=e.userData.strideBody.x,S=l>0&&l<1?Math.sin(Math.PI*l)**2:0;z.z=Math.max(z.z,.46*S,.49*W),c[20]=.082*m-.052*k,c[21]=.092*f,c[22]=-.042*W-.038*S,c[23]=.042*f,c[0]=(u(2.26*d)+.16*u(4.52*d-.57))*a,c[1]=(.018*u(1.13*d-.45)+.008*u(.77*d+.36))*a,c[2]=.02*a*u(2.26*d-1.4),c[3]=u(s),c[4]=b(s+.48),c[5]=b(s-.42),c[6]=u(s-.31),c[7]=b(2*s-.86),c[8]=u(s-.38),c[9]=u(s-.32),c[10]=u(s+.2),c[11]=u(s-.64),c[12]=u(2*s-.82),c[13]=b(2*s-1.31),c[14]=.77*b(A),c[15]=.77*u(A),c[16]=b(s-.87),c[17]=u(s-1.23),c[18]=b(2*s-1.52),c[19]=u(s-.25);{const N=d*.27+y.slot*.19,H=N-Math.floor(N),O=(Math.floor(N)%2?1:-1)*a*(g?.048:.029);if(c[1]+=O*ee((H-.14)/.62),c[2]-=.68*O*ee((H-.24)/.72),c[22]+=.012*a*u(2.26*d-.92)-.03*n+.026*f,w.z||r||n){const Y=b(s),Q=2*c[3]*Y;c[4]=Y*(.94-.32*Q),c[5]=Y*(.94+.32*Q);const B=.21+.17*(1-w.w)+.14*r+.25*n;c[6]=u(s-B),c[7]=b(2*s-.68-B),c[8]=u(s-B-.13),c[9]=u(s-B),c[10]=u(s+.31-B*.42),c[11]=u(s-B-.31),c[13]=b(2*s-.87-B),c[17]=u(s-1.03-B)}}if(!p&&o>0){const N=(D=e.userData).attachments??(D.attachments=new nt),H=.007*c[17]*r+.004*c[0]+.012*W;N.apply(c,t,o,w.w,H,-.029*n-.012*S)}else e.userData.attachments=void 0;T.set(s,r,n,t==="snowSinger"?3+i:C==="flute"?2:C==="daggers"?1:0)}const Nt=`
  // The long silk layers share a fitted front. Carry the leading toe
  // underneath the hem rather than pulling the whole skirt with the leg.
  float joint=floor(toonInk/16.);
  if(pace.w>=3. && (joint==1. || joint==2.)){
    // Stay inside the fitted waistband. Fade to full stride above the knee.
    float fit=smoothstep(.57,.82,transformed.y);
    transformed.z-=fit*.040*smoothstep(.06,.18,transformed.z);
    transformed.x*=1.-.07*fit;
  }
  if(pace.w>=3. && joint==6.){
    float y=transformed.y;
    float side=smoothstep(-.13,.13,transformed.x);
    float stepZ=poseWave[0].w*(pace.w-3.);
    float reach=mix(max(0.,-stepZ),max(0.,stepZ),side);
    float toe=1.-smoothstep(.10,.28,y);
    float room=1.-smoothstep(.71,.99,y);
    float front=smoothstep(-.04,.14,transformed.z);
    transformed.z+=room*mix(-.035*toe,.030+.067*reach+.104*toe*reach,front);
  }
  if(joint==5.||joint==6.){
    float fall=joint==5.?1.-smoothstep(.93,1.86,transformed.y):1.-smoothstep(.45,1.04,transformed.y);
    vec2 drift=poseWave[5].xy;
    // At a stop, open the leading pleats. Do not pull the far side
    // inward through the calf when the direction reverses.
    if(joint==6.)drift=.53*sign(transformed.xz)*max(vec2(0.),sign(transformed.xz)*drift);
    transformed.xz+=drift*fall;
  }
  bool rigidArm=joint==3.||joint==4.||joint==7.;
  float nod=rigidArm?0.:poseWave[5].z*smoothstep(1.53,1.83,transformed.y);
  transformed.y+=nod*transformed.z;
  transformed.z-=nod*(transformed.y-1.59);
  transformed.z+=poseWave[5].w*(rigidArm?1.:smoothstep(.54,1.44,transformed.y));
  float stroll=gaitFit.z;
  if(rest.y>0. || pace.y>0. || pace.z>0. || stroll>0.){
    float y=transformed.y;
    float ribs=smoothstep(.90,1.59,y);
    float head=smoothstep(1.59,1.91,y);
    bool prop=joint==3.;
    bool held=prop||joint==7.;
    float breath=poseWave[0].x,turn=poseWave[0].y;
    float drag=joint==5.?1.-head:0.;
    bool arm=held||joint==4.;
    float upper=arm?1.:ribs;
    float gaze=arm?0.:head;
    transformed.y+=.012*breath*upper-.35*turn*transformed.x*gaze;
    transformed.z+=breath*(.011*upper-.006*gaze)+.012*breath*max(0.,transformed.z)*ribs*(arm?0.:1.);
    transformed.x+=turn*(.48*upper+.16*gaze)+drag*poseWave[0].z;
    transformed.xz+=turn*gaze*vec2(transformed.z,-transformed.x);
    if(guardPose.z>0.){
      float body=held||joint==4.?1.:smoothstep(.34,1.3,y);
      float swivel=guardPose.x*(body-.83*gaze);
      float braceWeight=held?1.:joint==4.?.55:0.;
      float liftGuard=guardPose.y*braceWeight;
      vec2 socketGuard=vec2(1.46,.016);
      transformed.yz=socketGuard+mat2(cos(liftGuard),-sin(liftGuard),sin(liftGuard),cos(liftGuard))*(transformed.yz-socketGuard);
      transformed.xz=mat2(cos(swivel),-sin(swivel),sin(swivel),cos(swivel))*transformed.xz;
      float support=held||joint==4.?1.:smoothstep(.08,.96,y);
      transformed.y-=guardPose.z*support;
      transformed.x+=guardPose.w*support;
      transformed.z+=guardPose.z*(.64*body+1.18*(1.-smoothstep(0.,.38,abs(.51-y)))*(1.-body));
      transformed.x-=drag*.22*guardPose.x;
    }
    float dash=pace.z;
    float run=pace.y;
    float speed=run+dash;
    float lean=strideBody.x;
    float spring=strideBody.y;
    // Transfer weight to the supporting hip before driving through the toe.
    float hip=strideBody.z;
    float brace=(.023*hip+strideArms.z)*(1.-gaze);
    transformed.x+=.028*hip*(held?0.:smoothstep(.08,.92,y)*(1.-ribs));
    transformed.z+=.051*dash*(held?1.:smoothstep(.12,.95,y));
    // Roll around the pelvis instead of shearing the wrist and hilt.
    float roll=brace*(arm?1.:smoothstep(.14,.93,y));
    transformed.xy=vec2(0.,.92)+mat2(cos(roll),-sin(roll),sin(roll),cos(roll))*(transformed.xy-vec2(0.,.92));
    // The swing leg recovers heel-first. Its opposite has a stationary
    // sole through stance. Separating both legs from the skirt matters
    // particularly for ankle-length robes and capes.
    if(joint==1.||joint==2.){
      float side=joint==1.?-1.:1.;
      float pull=max(0.,side*poseWave[1].x);
      float drive=max(0.,side*poseWave[1].y);
      float lower=1.-smoothstep(.21,.63,y);
      float knee=1.-smoothstep(.0,.43,abs(y-.54));
      float lift=speed*pull*pull*(pace.w>=2.?.67:1.);
      // A different recovery path only on the swing foot. Moving the
      // planted leg as well would slide the ankle or tear the hip seam.
      transformed.x+=side*strideArms.w*(lift+.48*stroll*pull*pull)*(1.-smoothstep(.12,.37,y));
      // The base stride already folds the calf. As the heel rises into
      // the lining, ease out of the backward kick and roll under the hip.
      float tuck=smoothstep(.12,.31,y)*smoothstep(.10,.28,-transformed.z);
      transformed.z+=knee*.072*drive*speed-lower*(.116+.034*dash)*(1.-.86*tuck)*lift;
      transformed.y+=lower*(.162+.026*run)*lift+knee*.062*speed*drive*drive;
    }else if((pace.w==1.&&(held||joint==4.))||(pace.w>=2.&&held)){
      // Paired blades travel with the respective hand. The resting flute
      // is carried low in the right hand. During an attack the hand solver
      // owns these joints and the speed terms are zero.
      float side=prop&&pace.w>=2.?1.:sign(transformed.x);
      float pump=side*poseWave[1].z;
      float swing=strideArms.x*(run*(pace.w>=2.?.22:.18)*pump+dash*(.092+.07*pump)+stroll*.044*pump);
      // A dagger grip sits in front of its elbow, almost at elbow height.
      // Blend the bend on the upper sleeve, behind the grip plane. A
      // vertical cutoff through the palm used to fold it onto the blade.
      vec2 socket=vec2(gaitFit.y,.015);
      vec2 elbow=vec2(gaitFit.x,.025);
      float armY=y-(pace.w==1.?max(0.,transformed.z)*.71:0.);
      float distal=prop?1.:1.-smoothstep(gaitFit.x+.01,gaitFit.y-.02,armY);
      float curl=distal*(run*(.395-.11*pump)+dash*(.20-.04*pump));
      transformed.yz=elbow+mat2(cos(curl),-sin(curl),sin(curl),cos(curl))*(transformed.yz-elbow);
      transformed.yz=socket+mat2(cos(swing),sin(swing),-sin(swing),cos(swing))*(transformed.yz-socket);
    }else if(held){
      // The loaded arm absorbs the landing a little after the torso.
      // Rotate the hand, sleeve and full weapon around one socket. Both
      // hands stay on a two-handed hilt even when it crosses the body.
      float rebound=poseWave[1].w;
      float settle=poseWave[2].x;
      float cradle=strideArms.x*(.104*dash+gaitFit.w*(run*(.031*rebound+.018*settle)+dash*.021*rebound+stroll*(.013*rebound+.021*settle)));
      vec2 pivotGrip=vec2(1.435,.016);
      transformed.yz=pivotGrip+mat2(cos(cradle),-sin(cradle),sin(cradle),cos(cradle))*(transformed.yz-pivotGrip);
    }else if(joint==4.){
      float pump=poseWave[2].y;
      // Rotate the entire wrist and palm together. Translating vertices
      // by height used to collapse the forearm halfway through a stride.
      vec2 socket=vec2(gaitFit.y,.015);
      vec2 elbow=vec2(gaitFit.x,.018+.065*poseWave[2].z);
      // The base gait already carries the hand forward. Ease the bend
      // near that peak so the palm never folds back onto the cuff.
      float forearm=1.-smoothstep(gaitFit.x+.018,gaitFit.y-.05,y);
      float sleeve=1.-smoothstep(gaitFit.x+.06,gaitFit.y,y);
      float trail=poseWave[2].w;
      float curl=(run*(.50-.19*trail)+dash*(.32-.105*trail)+stroll*(.046-.035*trail))*forearm;
      float swing=strideArms.x*(run*(.235*pump-.11)+dash*(.11*pump-.32)+stroll*.048*pump)*sleeve;
      transformed.x-=strideArms.y*(.025*run+.048*dash+.012*stroll)*sleeve;
      transformed.yz=elbow+mat2(cos(curl),-sin(curl),sin(curl),cos(curl))*(transformed.yz-elbow);
      transformed.yz=socket+mat2(cos(swing),-sin(swing),sin(swing),cos(swing))*(transformed.yz-socket);
    }else if(joint==6.){
      // Blend both sides of the centre fold. Follow the knee through
      // mid-swing and let the lower edge trail during the heel recovery.
      float side=smoothstep(-.18,.18,transformed.x);
      float cycle=poseWave[1].y;
      float drive=mix(max(0.,-cycle),max(0.,cycle),side);
      float front=smoothstep(-.105,.105,transformed.z);
      float knee=1.-smoothstep(.06,.41,abs(y-.56));
      float rise=(.047+.047*drive)*(1.-smoothstep(.30,.91,y))+knee*(.030+.055*drive);
      // The paired-blade tunics are tighter behind the calf in the
      // handover between rear support and heel lift.
      float clearance=pace.w==1.?.016*run:0.;
      float tail=(.143+clearance+.068*dash+.021*poseWave[3].x)*(1.-smoothstep(.36,.92,y));
      transformed.z+=speed*mix(-tail,rise,front);
    }
    // Rotate the upper body round the pelvis. The shoulder, grip and
    // entire prop share one transform, including both ends of a long bow.
    float weight=(held||joint==4.)?1.:smoothstep(.58,1.24,y);
    // Counter-rotate ribs and pelvis. The gaze compensates for the
    // forward lean while the weapon and forearm share a rigid pivot.
    float twist=strideBody.w*(weight-.78*gaze);
    transformed.xz=mat2(cos(twist),-sin(twist),sin(twist),cos(twist))*transformed.xz;
    float angle=lean*weight;
    vec2 pivot=vec2(.92,0.);
    transformed.yz=pivot+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(transformed.yz-pivot);
    transformed.y+=spring*((held||joint==4.)?1.:smoothstep(.08,1.,y));
    float gazePitch=(lean*(.69+.08*dash)+(.014*run+.021*dash+.006*stroll)*poseWave[3].y)*gaze;
    vec2 nape=pivot+vec2(poseWave[3].z,poseWave[3].w);
    transformed.yz=nape+mat2(cos(gazePitch),-sin(gazePitch),sin(gazePitch),cos(gazePitch))*(transformed.yz-nape);
    transformed.z-=drag*(.116*run+.207*dash+.024*speed*poseWave[4].x);
    transformed.x+=drag*(speed+.47*stroll)*.039*poseWave[4].y;
    transformed.y+=drag*speed*(.027+.017*poseWave[4].z);
    transformed.x+=.014*speed*poseWave[4].w*upper;
  }
`,it=new Set(["ashKnife","mistKnife","veilDancer","blade","ashShade","coalHammer","forgeHand"]),ke=e=>it.has(e)?"090-grip2":"090-grip",q=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Bt(e){const t=q(e/.079)*(1-.76*q((e-.112)/.133)-.24*q((e-.179)/.115)),o=q((e-.137)/.07)*(1-q((e-.207)/.113)),a=q(e/.055)*(1-q((e-.1)/.24));return{drive:t,land:o,wake:a}}function Dt(e,t){if(e<=0||e>=1)return 0;const o=a=>a<=0||a>=1?0:16*a*a*(1-a)*(1-a);return t?.3*o(e/.21)+.67*o((e-.105)/.3)-1.19*o((e-.32)/.36)+.35*o((e-.59)/.29)-.085*o((e-.795)/.205):.42*o(e/.37)-o((e-.3)/.41)+.26*o((e-.65)/.35)}const lt=e=>e==="heavy"?1.22:e==="light"?.9:1;function ct(e,t,o=1){const a=Math.cos(e-.16*o),s=Math.sin(2*e-.38*o);return{roll:t*(.013*a+.004*a*s)/o,push:t*(.016*s-.005*Math.cos(4*e-.82))/o}}function ft(e,t,o,a){if(e<=.08||e>=1)return 0;const s=(e-.08)/.92;return 4*s*(1-s)*(t?1.21:1)*a*(o?.025:-.017)}function ht(e,t,o,a,s,r){var h;const n=e+"-"+(t>=11?11:6);if(r!==void 0){if(r<.18||r>.38)return;const f=(h=Ie[n])==null?void 0:h[a?1:0][1];return f?{x:84*f[3],y:84*f[4]}:void 0}const p=Math.round(9*o),g=o<=.08?0:s&&p<9?18+(a?8:0)+p:(a?9:0)+p,i=Qe[n];if(i)return{x:i[2*g]/64,y:i[2*g+1]/64}}function dt(e,t,o,a,s,r,n,p,g){if(!g.light||a<6)return;const i=ht(t,a,s,r,n,p);if(!i)return;const[,,h,f]=Oe[t];e.save(),e.translate(i.x*o/84,i.y*o/84),e.rotate(g.phase*1.6),e.globalAlpha*=g.light,e.fillStyle=a>=11?f:h;const m=o*(a>=11?.09:.06)*Math.sqrt(g.light);e.beginPath(),e.moveTo(0,-m),e.lineTo(.18*m,-.18*m),e.lineTo(.8*m,0),e.lineTo(.18*m,.18*m),e.lineTo(0,m),e.lineTo(-.18*m,.18*m),e.lineTo(-.8*m,0),e.lineTo(-.18*m,-.18*m),e.fill(),a>=11&&(e.strokeStyle=h,e.lineWidth=.88,e.beginPath(),e.arc(0,0,.65*m,-.4,.97),e.arc(0,0,.65*m,Math.PI-.4,Math.PI+.97),e.stroke()),e.fillStyle="#fff8de",e.beginPath(),e.arc(0,0,m*.2,0,Math.PI*2),e.fill(),e.restore()}let he="ink";const Gt=e=>{he=e},It=()=>he;function mt(e){var t;return(((t=e.canvas.dataset)==null?void 0:t.figureStyle)??he)==="relief"}const E=new Map,_=new WeakMap;function ut(e){if("rows"in e)return e.decode();const t=_.get(e);if(t||typeof e.decode!="function")return t;const o=e.decode().catch(()=>{}).finally(()=>{_.delete(e)});return _.set(e,o),o}const ie=e=>e.complete&&e.naturalWidth&&("rows"in e||!_.has(e)),$=new WeakMap;let ne;function le(){const e=performance.now()-750;let t=0,o=0,a=!1;for(const[s,r]of[...E].reverse()){if(!r.complete&&!r.naturalWidth)continue;const n=r.naturalWidth*r.naturalHeight*4;if(t+n>96*1024*1024||o>=24){if(($.get(r)??-1/0)<e){E.delete(s);continue}a=!0}t+=n,o++}a&&ne===void 0&&(ne=setTimeout(()=>{ne=void 0,le()},1e3))}const te=new WeakMap;function Ct(e,t,o){const a={scale:t,stamp:performance.now(),enemies:new Map};te.set(e,a);try{o()}finally{te.delete(e)}}const de=(e,t,o,a)=>(a&&(e==="archer"||e==="enemy")?"field-lite":"field")+(e==="archer"?"-cel":Ye()&&Le(e,t)?"-anime":"")+"/"+e+"-"+t+"-"+(o>=11?11:o>=6?6:1);function J(e,t,o=1,a=!1){const s=de(e,t,o,a);let r=E.get(s);if(r)E.delete(s);else{const n=e==="enemy"?Ke(t):e==="archer"?ke(t):e==="tower"?"0931-forge2":"090-forge";r=new Image,r.crossOrigin="anonymous",r.decoding="async",r.onload=le,r.src="https://0b43900b.stargate-assets-phanchicuonguit.pages.dev/models/"+s+".webp?v="+n,E.size>=24&&le()}return E.set(s,r),r}function pt(e,t,o=1,a=!1){if(e==="archer"&&!a){const r="https://0b43900b.stargate-assets-phanchicuonguit.pages.dev/models/"+de(e,t,o,!1)+".webp?v="+ke(t),n=He(r);if(n)return n}const s=J(e,t,o,a);return s.complete||ut(s),s}function gt(e,t,o,a,s){if(!e.canvas.dataset.tactical)return J(t,o,a);const r=te.get(e);if(t==="enemy"&&r){const f=r.enemies.get(o);if(f)return f}const n=(r==null?void 0:r.stamp)??performance.now();if(t!=="archer"&&t!=="enemy"){const f=J(t,o,a);return $.set(f,n),f}const p=r?void 0:e.getTransform(),g=s*((r==null?void 0:r.scale)??Math.hypot(p.a,p.b))<=128,i=pt(t,o,a,g);$.set(i,n);let h=i;if(!ie(i)){const f=E.get(de(t,o,a,!g));f&&ie(f)?h=f:g&&i.complete&&!i.naturalWidth&&(h=J(t,o,a)),h!==i&&$.set(h,n)}return t==="enemy"&&r&&r.enemies.set(o,h),h}let Z;function ce(e,t){e.fillStyle="#101e264f",e.beginPath(),e.ellipse(0,0,t*.19,t*.055,0,0,2*Math.PI),e.fill(),e.fillStyle="#16212840",e.beginPath(),e.ellipse(0,-t*.004,t*.105,t*.025,0,0,2*Math.PI),e.fill()}function wt(e,t){var a;let o=(a=te.get(e))==null?void 0:a.scale;if(o===void 0){const s=e.getTransform();o=Math.max(Math.hypot(s.a,s.b),Math.hypot(s.c,s.d))}if(t*o>640)return ce(e,t);if(!Z){Z=document.createElement("canvas"),Z.width=256,Z.height=80;const s=Z.getContext("2d");s.translate(128,40),ce(s,640)}e.drawImage(Z,-t*.2,-t*.0625,t*.4,t*.125)}function Ht(e,t,o,a,s,r,n,p,g,i,h=!1,f,m="walk",k,l=!1,W=0,y){var c;if(!mt(e))return!1;const x=gt(e,t,o,r,n);if(!x.complete||!x.naturalWidth||e.canvas.dataset.tactical&&!ie(x))return e.canvas.dataset.tactical?(e.save(),e.fillStyle="#95b5b3",e.beginPath(),e.ellipse(a,s,n*.16,n*.06,0,0,Math.PI*2),e.fill(),e.restore(),!0):!x.complete;const F=t==="tower",z=!F&&f!==void 0,T=z?Ee:12,w=z?qe.length:9;let d=0,v=0;if(z&&f>0&&f<1){const u=Ze(f);u&&(d=(h?w:0)+u)}else g>.08?d=(h?w:0)+Math.max(1,Math.min(w,Math.round(g*w))):!F&&i!==void 0&&(d=1+2*w+(Math.round(i*T/8)%T+T)%T);const j=x.naturalWidth/4,M=1+2*w+T;if(t==="archer"&&x.naturalHeight/j*4>=M+24){const u=x.naturalHeight===Math.ceil((M+28+(z?0:16))/4)*j,b=e.canvas.dataset.peaceful==="true"||!!e.canvas.dataset.exhibit;if(u&&b&&!d){const A=(k??0)*2.26+o.charCodeAt(0);d=M+24+([0,0,1,0,2,2,3,2][Math.floor(A*4/Math.PI)%8]||0)}else if(u&&!z&&l&&d>0&&d<=2*w&&d%w)d=M+28+(h?8:0)+d%w-1;else if(d>=1+2*w&&i!==void 0&&m!=="walk"){const A=(i%8+8)%8;d=M+(m==="run"?Math.round(A*1.5)%12:12+Math.round(A)%8)}else if(!d&&k!==void 0){v=Me(o,k);const A=v*1.83;d=[0,1,2,1,0,3,4,3][Math.floor(A*4/Math.PI)%8]||0,y&&y.rest>.23&&(d=(y.yaw<0?2:0)+(y.rest>.65?2:1)),d&&(d+=M+19)}}if(e.save(),e.translate(a,s),p<0&&(!F||(c=Ce[o])!=null&&c[2])&&e.scale(-1,1),t==="enemy"&&e.canvas.dataset.tactical?wt(e,n):ce(e,n),t==="archer"&&k!==void 0){const u=re[o],b=lt(u==null?void 0:u.build);if(z&&f>0&&f<1)e.rotate(ve(o,h,g,l,f,W));else if(i!==void 0&&!g){const{roll:A,push:S}=ct(i*Math.PI/4,m==="run"?1:m==="sprint"?.71:.54,b),D=fe(o);e.translate(n*S*.26*D.lean,0),e.rotate(A*D.transfer)}else!z&&g>0&&g<1&&e.rotate(ft(g,h,l,b)+ve(o,h,g,l,void 0,W))}v&&e.canvas.dataset.tactical&&e.rotate(-.017*Math.sin(v-.49)),y&&!F&&e.rotate(.57*y.lean-.5*y.roll+.23*y.yaw+.018*y.nod),e.canvas.dataset.tactical?F&&(e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="medium"):(e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high");const C=Math.floor(d/4),P="rows"in x;return e.drawImage(P?x.rows[C]:x,d%4*j,P?0:C*j,j,j,-.5*n,-.84*n,n,n),!F&&(y!=null&&y.light)&&i===void 0&&dt(e,o,n,r,g,h,l,f,y),e.restore(),!0}const Rt=e=>Math.abs(e)<.05?void 0:Math.asin(Math.max(-1,Math.min(1,e)))*4/Math.PI;export{ft as a,lt as b,gt as c,J as d,fe as e,Ht as f,pt as g,Bt as h,Ft as i,ut as j,Dt as k,It as l,Gt as m,Tt as n,ke as o,$e as p,Nt as q,jt as r,Rt as s,Pt as t,mt as u,At as v,Ct as w};
