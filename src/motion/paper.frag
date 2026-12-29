    precision highp float;
    out vec4 outputColor;
    uniform sampler2D photo;
    uniform vec2 resolution, imageSize;
    uniform float brush;
    uniform bool skin;
    uniform int count;
    uniform vec3 path[44];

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
      float d = -3., softness = brush*.36;
      for (int i=0; i<44; ++i) {
        if(i>=count) break;
        float r = path[i].z - distance(p,path[i].xy);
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
      vec4 sampleColor = texture(photo,clamp(uv,0.,1.));
      if(skin) {
        // Feather the light along the brush edge, keeping pores visible inside.
        float shine = 1.-smoothstep(.0,.15*brush,abs(d));
        float halo = 1.-smoothstep(.0,.52*brush,abs(d));
        vec3 lit = sampleColor.rgb + vec3(.055,.046,.035) + vec3(.19,.18,.16)*shine + .055*halo;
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
        outputColor=vec4(mix(edge,product,inside),alpha);
      }
    }
