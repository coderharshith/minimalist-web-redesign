    precision highp float;
    out vec4 outputColor;
    uniform sampler2D photo;
    uniform vec2 resolution, imageSize;
    uniform float brush;
    uniform bool skin, dosing, cream;
    uniform int count;
    uniform vec4 path[44];

    float hash(vec2 p) {
      vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
      v += dot(v, v.yzx + 33.33);
      return fract((v.x + v.y) * v.z);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f*f*(3. - 2.*f);
      return 2.*mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
                    mix(hash(i + vec2(0,1)), hash(i + 1.), f.x), f.y) - 1.;
    }
    void main(){
      vec2 p = (gl_FragCoord.xy-.5*resolution)/resolution.y;
      float d = -3., softness = brush*.36, coverage = 0.;
      for (int i=0; i<44; ++i) {
        if(i>=count) break;
        vec2 offset = p-path[i].xy;
        float r = path[i].z - length(offset);
        if (cream) {
          float radial = length(vec2(offset.x,offset.y-.16*offset.x)*vec2(.7,1.6));
          coverage=max(coverage,path[i].w*(1.-smoothstep(.04,.55,radial/brush)));
        } else if (!skin) {
          coverage=max(coverage,path[i].w*smoothstep(-.5*brush,-.18*brush,r));
        }
        float h = max(softness - abs(r-d),0.);
        d = max(d,r) + .25*h*h/softness;
      }
      if(d < -.6*brush) discard;
      float unit = brush*9.;
      vec2 q = p/unit;
      float fibres = .05*noise(q*13. + 11.26) + .022*noise(q*42. + 13.14) + .006*noise(q*120. + 5.29);
      d += (skin?.22:.45)*unit*fibres;
      float aa = 1./resolution.y;
      vec2 uv = .5 + p/imageSize;
      if(skin) uv.y -= .04*(1.-1./imageSize.y);
      if(dosing) {
        // Bend the skin texture under a convex lens centered on the live drop.
        vec2 delta = p-path[0].xy;
        float rr = length(delta/vec2(1.,.92))/(brush*.47);
        float height = sqrt(max(0.,1.-rr*rr));
        uv -= delta*(.32*height)/imageSize;
      }
      vec4 sampleColor = texture(photo,clamp(uv,0.,1.));
      if(skin) {
        // Feather the light along the brush edge, keeping pores visible inside.
        float shine = 1.-smoothstep(.0,.46*brush,abs(d));
        vec3 lit = sampleColor.rgb + vec3(.053,.047,.04) + .034*shine;
        if (cream) {
          float silk = .6+.04*noise(320.*vec2(q.x*.11,q.y-.16*q.x));
          lit=mix(lit,vec3(1.,.99,.965),silk*coverage);
        }
        outputColor = vec4(lit,smoothstep(-.44*brush,.08*brush,d));
      } else {
        vec2 base = (uv-vec2(.5,.037))/vec2(.355,.018);
        vec3 product = mix(vec3(1.-.13*exp(-dot(base,base)*1.4)),sampleColor.rgb,clamp((sampleColor.a-.018)/.97,0.,1.));
        if(any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.)))) product=vec3(1.);
        float width=(.015+.008*noise(q*31.+17.2))*unit;
        float lip=-d-width;
        vec3 edge=vec3(.984,.980,.965)+.034*noise(p*420.);
        edge*=1.-.065*(1.-smoothstep(0.,.006,-d));
        edge=mix(edge,vec3(.35),smoothstep(-aa,aa,lip));
        float alpha=1.-.94*smoothstep(-aa,aa,lip)-.06*smoothstep(.0,.04*unit,lip);
        float inside=smoothstep(-aa,aa,d);
        product*=mix(.84,1.,smoothstep(0.,.028*unit,d));
        // An opaque patch fully covers only the type beneath it. The white
        // paper and the product recede together as the individual dab ends.
        outputColor=vec4(mix(edge,product,inside),alpha*coverage);
      }
      // Transparent pixels must contribute no colour outside the torn edge.
      if(outputColor.a < .0039) discard;
      outputColor.rgb *= outputColor.a;
    }
