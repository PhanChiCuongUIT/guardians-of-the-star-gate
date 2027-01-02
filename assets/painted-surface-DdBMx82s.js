import{q as S}from"./field-figures-BePpfQLs.js";import{g as _}from"./foe-body-BrO1VJnI.js";import{l as U,c as V,V as C,s as n,d as L,cJ as P,cK as D,cL as z,cM as T,x as W}from"./face-atlas-DXoRYmTr.js";import"./face-fits-ucOoS_XG.js";import"./bow-release-DZRHIxht.js";import"./regional-bosses-CDFAMgUX.js";import"./signatures-Dy7aAxY5.js";import"./catalog-D7r-ceK4.js";import"./tower-cycle-BTcEhnF5.js";import"./interface-kit-Dhj3XEZc.js";import"./presentation-08Zp48Km.js";import"./guide-walk-kKyvS3g0.js";import"./battlefield-art-2xFrUkoS.js";import"./field-surface-DSDSsoex.js";import"./stages-i6lnTv9a.js";import"./expedition-Dakao8g9.js";import"./arsenal-C61GOXoO.js";import"./weapon-paths-BFVh51K5.js";function Z(o=!0,l,r,i,m=!1){const t=new U({vertexColors:!0,side:V,roughness:.83}),a=o||m,f=!!l&&!!r&&_(),g=t.userData.step=new C,p=t.userData.lift=new n(1,0,0,0),u=t.userData.bank=new L(1,0),d=t.userData.gleam=new n(0,0,0,0),v=t.userData.rest=new n(0,0,0,0),h=t.userData.guard=new n,x=t.userData.pace=new n(0,0,0,0),k=t.userData.gaitFit=new n,b=t.userData.poseWave=new Float32Array(24),w=t.userData.strideBody=new n(0,0,0,0),y=t.userData.strideArms=new n(1,1,0,0);return t.customProgramCacheKey=()=>(f?"ink-":"")+(a?"cel-":"")+(l?"guardian-swatch":o?"character-atlas":"plain-pigment")+(r?"-gesture":"")+(i?"-portrait":""),t.onBeforeCompile=e=>{e.vertexShader=`#undef USE_SHADOWMAP
`+e.vertexShader,e.fragmentShader=f?`
      uniform vec3 diffuse;
      uniform float opacity;
      varying vec3 vViewPosition;
      #include <common>
      #include <color_pars_fragment>
      #include <normal_pars_fragment>
      #include <fog_pars_fragment>
      void main(){
        vec4 diffuseColor=vec4(diffuse,opacity);
        #include <color_fragment>
        #include <normal_fragment_begin>
        vec3 outgoingLight=diffuseColor.rgb;
        #include <opaque_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
        #include <premultiplied_alpha_fragment>
        #include <dithering_fragment>
      }
    `:`#undef USE_SHADOWMAP
`+e.fragmentShader,o&&Object.assign(e.uniforms,l??{facePaint:T,clothPaint:z,limbPaint:D,lockPaint:P}),e.uniforms.guardPose={value:h},e.uniforms.rest={value:v},e.uniforms.pace={value:x},e.uniforms.gaitFit={value:k},e.uniforms.poseWave={value:b},e.uniforms.strideBody={value:w},e.uniforms.strideArms={value:y};const c=`uniform vec4 rest; uniform vec4 pace; varying float cel; varying float finish; varying vec3 paintPoint;
`;e.vertexShader=(o?"attribute vec2 faceUV; varying vec2 pigmentUV; ":"")+"attribute float toonInk; uniform vec4 guardPose, gaitFit, strideBody, strideArms; uniform vec4 poseWave[6]; "+c+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(o?"pigmentUV=faceUV; ":"")+"cel=mod(toonInk,2.); finish=floor(mod(toonInk,16.)*.5); paintPoint=position;"),o&&!a&&(e.vertexShader=e.vertexShader.replace("paintPoint=position;",`
        paintPoint=position;
        if(finish==5.){
          vec2 tile=faceUV*vec2(8.,5.);
          if(floor(tile.x)!=0.||floor(tile.y)!=0.){ // snowSinger has a full train
            float down=1.-fract(tile.y);
            pigmentUV.y+=max(0.,down-.66)*.48/5.;
          }
        }
      `)),r&&(e.uniforms.weaponGleam={value:d},e.vertexShader=`varying float weaponMask;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 weaponMask=float(floor(toonInk/16.)==3.);`),e.fragmentShader=`varying float weaponMask; uniform vec4 weaponGleam;
`+e.fragmentShader,e.uniforms.strokeTurn={value:r},e.uniforms.strokeLift={value:p},e.uniforms.strokeBank={value:u},e.uniforms.strokeStep={value:g},e.vertexShader=`
        uniform vec4 strokeTurn,strokeLift;
        uniform vec2 strokeBank;
        uniform vec3 strokeStep;
        vec3 strokeRotate(vec3 p,bool grip,float shoulder){
          vec4 r=strokeTurn;
          if(grip){
            vec2 v=p.yz-vec2(shoulder,0.);
            p.yz=vec2(strokeLift.x*v.x-strokeLift.y*v.y+shoulder,strokeLift.x*v.y+strokeLift.y*v.x);
          }
          float depth=p.z*r.x-p.x*r.y;
          vec2 tilt=vec2(p.x*r.x+p.z*r.y,p.y*r.z-depth*r.w);
          return vec3(tilt*strokeBank.x+vec2(-tilt.y,tilt.x)*strokeBank.y,depth*r.z+p.y*r.w);
        }
      `+e.vertexShader.replace("#include <morphnormal_vertex>",`
        #include <morphnormal_vertex>
        float segment=floor(toonInk/16.);
        bool grip=segment==3.||segment==4.||segment==7.;
        float upper=grip?1.:smoothstep(.42,1.02,position.y);
        objectNormal=mix(objectNormal,strokeRotate(objectNormal,grip,0.),upper);
      `).replace("#include <morphtarget_vertex>",`
        #include <morphtarget_vertex>
        if(segment==2.){
          float foot=1.-smoothstep(.21,.90,position.y);
          float knee=1.-smoothstep(0.,.39,abs(position.y-.53));
          transformed.z+=foot*strokeStep.x+knee*strokeStep.z;
          transformed.y+=foot*strokeStep.y;
        }else if(segment==6.){
          float forward=smoothstep(-.15,.03,transformed.x)*smoothstep(-.09,.09,transformed.z);
          float knee=1.-smoothstep(0.,.44,abs(position.y-.53));
          transformed.z+=forward*((1.-smoothstep(.23,.93,position.y))*strokeStep.x+knee*strokeStep.z);
        }
        vec3 hip=vec3(0.,.84,0.);
        transformed=mix(transformed,hip+strokeRotate(transformed-hip,grip,.62)+vec3(strokeLift.z,-strokeLift.w,0.),upper);
      `)),o&&(e.vertexShader=e.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
`+S)),i&&(e.uniforms.glance={value:i.glance},e.uniforms.leftArm={value:i.leftArm},e.uniforms.rightArm={value:i.rightArm},e.uniforms.pivots={value:i.pivots},e.uniforms.wristCue={value:i.wristCue},e.vertexShader="uniform vec4 glance,leftArm,rightArm,pivots,wristCue; "+e.vertexShader.replace("#include <project_vertex>",i.vertex+`
#include <project_vertex>`));const s=a?i==null?void 0:i.eyes:void 0;s&&(e.uniforms.eyeShape={value:s.shape},e.uniforms.eyeTint={value:s.iris},e.fragmentShader=`uniform vec4 eyeShape; uniform vec3 eyeTint;
`+e.fragmentShader);const A=l?`#define GUARDIAN_SWATCH
uniform sampler2D guardianPaint; uniform vec2 tileOrigin;`:"uniform sampler2D limbPaint; uniform sampler2D clothPaint; uniform sampler2D facePaint; uniform sampler2D lockPaint;";e.fragmentShader=(o?`#define CHARACTER_PAINT
`+A+" varying vec2 pigmentUV; ":m?"const vec2 pigmentUV=vec2(0.); ":"")+(f?c.replace("varying float cel;","const float cel=1.;"):c)+e.fragmentShader.replace("#include <color_fragment>",f?"#include <color_fragment>":`
      #include <color_fragment>
      vec3 p=paintPoint;
      float visible=1./(1.+50.*length(fwidth(p)));
      float wash=sin(23.*p.y+4.*sin(10.*p.z+8.*p.x))*sin(19.*p.x+6.*p.z);
      float fleck=fract(sin(dot(floor(p*210.),vec3(31.61,57.3,17.43)))*14671.39);
      diffuseColor.rgb*=1.+(1.-cel)*visible*(.055*wash+.046*(fleck-.5));
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      if(finish>2.5)roughnessFactor=.40;
      else if(finish>1.5)roughnessFactor=.57;
    `).replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.8);
      // Compress the darkest fabric folds and tint the silhouette like painted ink.
      outgoingLight=max(outgoingLight,diffuseColor.rgb*vec3(.24,.215,.235));
      outgoingLight=mix(outgoingLight, diffuseColor.rgb*.42, .055);
      outgoingLight*=vec3(1.)-edge*vec3(.23,.19,.14);
      bool skin=finish>.5&&finish<1.5;
      if(skin&&cel<.5){
        float grazing=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);
        outgoingLight+=diffuseColor.rgb*vec3(.079,.027,.016)*grazing;
      }
      if(cel>.5){
        vec3 key=normalize(mat3(viewMatrix)*vec3(-.44,.72,.60));
        float incidence=dot(normalize(normal),key);
        float feather=clamp(fwidth(incidence)*1.5,.035,.13);
        float band=smoothstep(-feather,feather,incidence);
        vec3 tint=mix(vec3(.64,.61,.75),vec3(1.23,1.16,1.10),band);
        float highlight=smoothstep(.77,.82,incidence);
        vec3 paint=diffuseColor.rgb*tint*(1.+.16*highlight);
        if(skin){
          float cheekLight=smoothstep(-.3,.92,incidence);
          paint=diffuseColor.rgb*mix(vec3(.75,.57,.61),vec3(1.10,1.04,1.015),cheekLight);
        #ifdef CHARACTER_PAINT
          // Skin has no atlas sample. Its first coordinate stores the soft
          // contact shadow under the jaw and the turned edge of a sleeve.
          paint*=mix(vec3(1.),vec3(.62,.52,.55),pigmentUV.x);
        #endif
        #ifdef CHARACTER_PAINT
        }else if(finish>1.5&&finish<2.5){
          // Soft value changes preserve fine strands between the painted
          // highlights instead of switching an entire curl from dark to light.
          paint=diffuseColor.rgb*mix(vec3(.68,.64,.74),vec3(1.08,1.05,1.07),
            smoothstep(-.72,.84,incidence));
          if(pigmentUV.y>0.){
            // Fine fibres follow the curl in mesh space. Fade the ink before
            // it aliases in the smaller field frames and distant poses.
            float t=pigmentUV.y;
            float u=pigmentUV.x+.019*sin(8.*t+3.*pigmentUV.x);
            float visible=1.-smoothstep(.025,.18,fwidth(u));
            float strand=.078*sin(29.*u+2.*t)+.043*sin(63.*u-4.*t);
            float part=.365-.043*sin(5.*u)+.016*sin(13.*u);
            float glint=exp(-250.*pow(abs(t-part),2.))*(.58+.42*sin(34.*u));
            float ends=smoothstep(.47,.96,t);
            strand+=ends*.056*sin(46.*u-7.*t);
            float edgeInk=smoothstep(.27,.5,abs(pigmentUV.x-.5));
            float ribbon=exp(-65.*pow(abs(t-.40+.054*sin(6.*u)),2.));
            paint*=.84+.19*sin(3.14*t)+visible*(strand-.31*edgeInk+.063*ribbon+.112*glint);
            paint+=vec3(.022,.019,.016)*(ribbon+.48*glint)*visible*smoothstep(-.12,.62,incidence);
          }
        #endif
        }else if(finish>2.5){
          vec3 h=normalize(key+normalize(vViewPosition));
          paint+=vec3(.31,.26,.18)*smoothstep(.88,.97,dot(normalize(normal),h));
        }
        float outline=skin?.28*smoothstep(.72,.97,edge):smoothstep(.48,.72,edge);
        #ifdef CHARACTER_PAINT
        if(finish>1.5&&finish<2.5)outline*=.58;
        #endif
        outgoingLight=mix(paint,paint*.28+vec3(.018,.014,.032),outline);
        #ifdef CHARACTER_PAINT
        #ifdef GUARDIAN_SWATCH
        vec2 localUV=clamp(pigmentUV*vec2(8.,5.)-tileOrigin,.00195,.99805);
        // Two 512px tiles, with 256px sleeve and hair tiles on the right.
        vec2 packedUV=finish<5.5?vec2((localUV.x+step(4.5,finish))*.4,localUV.y):
          vec2(.8+localUV.x*.2,(finish>6.5?0.:.5)+.5*localUV.y);
        vec3 localPaint=texture2D(guardianPaint,packedUV).rgb;
        #endif
        if(finish>6.5){
          #ifdef GUARDIAN_SWATCH
          vec3 comb=localPaint;
          #else
          vec3 comb=texture2D(lockPaint,pigmentUV).rgb;
          #endif
          // Fold the brushwork around the swept volume. The narrow dark
          // edges follow the changing normal instead of facing the viewer.
          // Isolated white paper between the illustrated strands should
          // not turn into a specular highlight at the side of the head.
          vec3 locks=mix(diffuseColor.rgb,min(comb,diffuseColor.rgb*1.32+.07),.76);
          outgoingLight=locks*mix(vec3(.66,.59,.68),vec3(1.12,1.10,1.08),smoothstep(-.66,.89,incidence));
          outgoingLight*=1.-.31*smoothstep(.45,.97,edge);
        }else if(finish>4.5){
          #ifdef GUARDIAN_SWATCH
          vec3 cloth=localPaint;
          #else
          vec3 cloth=finish>5.5?texture2D(limbPaint,pigmentUV).rgb:texture2D(clothPaint,pigmentUV).rgb;
          #endif
          ${a?"":`
          // Some profile paintings include the model's hand across the hip.
          // Wrap the adjacent back pleat onto that strip in both atlas layouts.
          if(finish==5.){
            vec2 sheet=pigmentUV*vec2(8.,5.);
            vec2 uv=fract(sheet);
            float down=1.-uv.y;
            float side=min(uv.x,1.-uv.x);
            float weight=(1.-smoothstep(.071,.132,abs(side-.253)))*
              smoothstep(.17,.24,down)*(1.-smoothstep(.615,.695,down));
            if(weight>0.&&floor(sheet.y)>0.){
              float fold=.095+.52*(side-.25);
              float u=uv.x<.5?fold:1.-fold;
              #ifdef GUARDIAN_SWATCH
              vec3 adjacent=texture2D(guardianPaint,vec2(.4+.4*u,uv.y)).rgb;
              #else
              vec3 adjacent=texture2D(clothPaint,vec2((floor(sheet.x)+u)/8.,pigmentUV.y)).rgb;
              #endif
              cloth=mix(cloth,adjacent,weight);
            }
          }`}
          outgoingLight=cloth*mix(vec3(.62,.60,.69),vec3(1.14,1.10,1.07),smoothstep(-.40,.90,incidence));
          outgoingLight*=1.-.35*smoothstep(.55,.96,edge);
        }else if(finish>3.5){
          #ifdef GUARDIAN_SWATCH
          vec3 pigment=localPaint;
          #else
          vec3 pigment=texture2D(facePaint,pigmentUV).rgb;
          #endif
          // Draw the closing lid in the moving face's cylindrical UV space.
          // The iris is occluded at the lash, never squashed or camera-facing.
          ${(s==null?void 0:s.curves)??`
          if(rest.z>.001){
            vec2 tile=pigmentUV*vec2(8.,5.);
            vec2 a=vec2(abs(fract(tile.x)-.5)-.084,1.-fract(tile.y)-rest.w)*512.;
            float lid=12.-.018*a.x*a.x-.16*a.x;
            float stroke=lid-(1.-rest.z)*39.;
            if(abs(a.x)<28. && a.y<lid+9. && a.y>-28.){
              float inside=1.-smoothstep(20.,29.,abs(a.x));
              float closed=smoothstep(.05,.31,rest.z);
              vec2 corner=vec2((floor(tile.x)+.5)/8.,(floor(tile.y)+1.-rest.w+.018)/5.);
              #ifdef GUARDIAN_SWATCH
                vec3 skinTone=texture2D(guardianPaint,(corner*vec2(8.,5.)-tileOrigin)*vec2(.4,1.)).rgb;
              #else
                vec3 skinTone=texture2D(facePaint,corner).rgb;
              #endif
              pigment=mix(pigment,skinTone,inside*closed*(1.-smoothstep(stroke-2.,stroke+2.,a.y)) );
              pigment=mix(pigment,skinTone,inside*smoothstep(.61,.91,rest.z));
              pigment=mix(pigment,vec3(.025,.008,.026),inside*closed*(1.-smoothstep(1.,3.,abs(a.y-stroke))));
            }
          }
          `}
          ${a?`
          outgoingLight=pigment*mix(vec3(.92,.84,.89),vec3(1.02,1.015,1.),smoothstep(-.82,.05,incidence));
          `:`outgoingLight=pigment*mix(vec3(.78,.72,.77),vec3(1.04,1.02,1.),smoothstep(-.48,.70,incidence));
          outgoingLight*=1.-.48*smoothstep(.51,.95,edge);`}
        }
        #endif
      }
      ${a?`
      // Flat local colours, a hard two-value terminator and a fine ink rim.
      // Use the facial atlas unquantized so small lashes stay antialiased.
      if(cel>.5){
        vec3 n=normalize(normal);
        float light=dot(n,normalize(mat3(viewMatrix)*vec3(-.44,.72,.60)));
        float aa=clamp(fwidth(light),.014,.12);
        float lit=smoothstep(-.12-aa,-.12+aa,light);
        vec3 tone=mix(vec3(.61,.54,.69),vec3(1.13,1.09,1.08),lit);
        if(finish>3.5 && finish<4.5){
          outgoingLight*=vec3(.993,1.008,1.024);
        }else if(skin){
          outgoingLight=mix(diffuseColor.rgb,vec3(1.,.86,.88),.19)*mix(vec3(.81,.63,.68),vec3(1.06,1.08,1.10),smoothstep(-.34,.09,light));
          outgoingLight*=mix(vec3(1.),vec3(.76,.63,.69),pigmentUV.x);
        }else{
          bool lock=finish>6.5||(finish>1.5&&finish<2.5);
          vec3 local=mix(outgoingLight,diffuseColor.rgb,lock?.70:.035);
          // Inked folds in place of continuous textile shading.
          if(finish>4.5&&!lock){
            float y=max(.025,dot(local,vec3(.25,.63,.12)));
            float stepY=floor(sqrt(y)*8.+.45)/8.;
            local*=mix(1.,stepY*stepY/y,.74);
          }
          float luma=dot(local,vec3(.25,.63,.12));
          outgoingLight=max(vec3(.0),mix(vec3(luma),local,lock?1.08:1.07))*tone;
          if(lock){
            float x=pigmentUV.x;
            float band=abs(pigmentUV.y-.41-.06*sin(x*5.4)-.018*sin(x*22.));
            float shine=1.-smoothstep(.012,.040+fwidth(band),band);
            float strand=smoothstep(.424,.51,abs(x-.5));
            float key=smoothstep(-.25,.08,light);
            vec3 locks=diffuseColor.rgb;
            outgoingLight=locks*mix(vec3(.66,.58,.75),vec3(1.11,1.06,1.09),key);
            outgoingLight*=1.-.35*strand;
            outgoingLight+=vec3(.16,.141,.15)*shine*key*(.82-.21*sin(21.*x));
          }
        }
        // Antialiased grazing stroke. Warm linework along the jaw and
        // throat, dark plum at the folds of the costume and around locks.
        float contour=smoothstep(.19,.68,edge);
        vec3 ink=skin||finish==4.?vec3(.11,.041,.052):vec3(.024,.011,.034);
        outgoingLight=mix(outgoingLight,ink,contour*(skin?.46:.78));
      }`:""}
      ${r?`
      // The hand and sleeve use other rig codes. The moving reflection
      // follows only steel, even when an arrow releases or a dagger flips.
      if(weaponMask>.5 && weaponGleam.w>0.){
        float axis=paintPoint.y+.55*paintPoint.z+.17*paintPoint.x;
        float d=abs(axis-weaponGleam.w);
        float rim=1.-smoothstep(.01,.13,d);
        outgoingLight+=weaponGleam.rgb*(.14+.38*edge+.72*rim);
      }`:""}
      #include <opaque_fragment>
    `)},t}export{W as loadFacePaint,Z as paintedSurface};
