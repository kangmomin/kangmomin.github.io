import * as T from 'three'

// Static geometry is baked into one vertex-coloured mesh per block.
// Windows and trim share a draw call with the surrounding architecture.
const cube = new T.BoxGeometry().toNonIndexed()
const V = (x,y,z)=>new T.Vector3(x,y,z)
const tau = Math.PI * 2
const shade = new T.Color(), normal = V(0,0,0), point=V(0,0,0)
const matrix = new T.Matrix4(), orient = new T.Quaternion(), lighting = new T.Matrix3()
const key = V(.7,.75,-.36).normalize()
let seed = 18123
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const pick=a=>a[Math.floor(rnd()*a.length)]
const dark=0x191932, wall=0x434064, pale=0xb58da2, glow=0xffc489, pink=0xff6965, steel=0x636184
const lights=[0xffaf72,0xfcc0a5,0xffebbb,0xe87469,0x869dcc]
export function makeTown(scene){
  let pos=[], col=[]
  const glows=[]
  function geo(mesh,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,lit=false){
    const vert=mesh.attributes.position,norm=mesh.attributes.normal
    orient.setFromEuler(new T.Euler(rx,ry,rz))
    matrix.compose(V(x,y,z),orient,V(w,h,d))
    lighting.getNormalMatrix(matrix)
    shade.set(c)
    for(let i=0;i<vert.count;i++){
      point.fromBufferAttribute(vert,i).applyMatrix4(matrix)
      pos.push(point.x,point.y,point.z)
      if(lit){col.push(shade.r,shade.g,shade.b);continue}
      normal.fromBufferAttribute(norm,i).applyMatrix3(lighting).normalize()
      const s=Math.max(0,key.dot(normal)), f=Math.max(0,normal.y)
      col.push(shade.r*(.52+s*.72+f*.32),shade.g*(.65+s*.32+f*.2),shade.b*(.86+s*.08+f*.05))
    }
  }
  const box=(c,x,y,z,w,h,d,ry=0,rz=0)=>geo(cube,c,x,y,z,w,h,d,0,ry,rz)
  const neon=(c,x,y,z,w,h,d,ry=0,rz=0)=>geo(cube,c,x,y,z,w,h,d,0,ry,rz,true)
  const cyl=(c,x,y,z,r,h,top=r,n=16,lit=false,rz=0)=>geo(new T.CylinderGeometry(top,r,h,n).toNonIndexed(),c,x,y,z,1,1,1,0,0,rz,lit)
  const ball=(c,x,y,z,r,sy=1,lit=false)=>geo(new T.SphereGeometry(1,16,10).toNonIndexed(),c,x,y,z,r,r*sy,r,0,0,0,lit)
  function group(){
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geometry.setAttribute('color',new T.Float32BufferAttribute(col,3))
    const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true}))
    scene.add(mesh)
    pos=[];col=[]
    return mesh
  }
  const tex=document.createElement('canvas')
  tex.width=tex.height=128
  const ctx=tex.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  ;[1,.38,.145,.05,0].forEach((a,i)=>g.addColorStop([0,.12,.3,.6,1][i],`rgba(255,255,255,${a})`))
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  const halo=new T.CanvasTexture(tex)
  function light(c,x,y,z,size=1,opacity=.54){
    const b=new T.Sprite(new T.SpriteMaterial({map:halo,color:c,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
    b.position.set(x,y,z);b.scale.setScalar(size);scene.add(b);glows.push(b)
    return b
  }
  const antenna=(x,y,z,h)=>{
    box(dark,x,y+h/2,z,.055,h,.055)
    for(let i=1;i<4;i++)box(pale,x,y+h*i/5,z,.09,.06,.09)
    neon(0xff4858,x,y+h,z,.095,.105,.095)
    if(Math.abs(x)<10 && Math.abs(z)<4) light(0xff3333,x,y+h,z,.84)
  }
  function tower(x,z,w,h,d){
    const c=pick([0x3c345b,0x242542,0x514367,0x302c4d,0x393050])
    box(c,x,h/2-.12,z,w,h,d)
    box(0x664f70,x,h-.12,z,w+.09,.14,d+.09)
    box(c,x-.13*w,h+.1,z,w*.46,.42,d*.58)
    if(rnd()<.33)antenna(x,h+.3,z,.36+rnd())
    const on=pick(lights), rows=Math.floor(h/.44)
    for(let i=0;i<rows;i++){
      const y=i*.44+.23
      for(let side=0;side<4;side++){
        const sign=side<2?1:-1,along=side%2===0,dd=along?w:d, N=Math.floor(dd/.33)
        const shade=rnd()<.1?on:0x201f3c
        for(let j=0;j<N;j++){
          if(rnd()<.23)continue
          const offset=((j+.5)/N-.5)*dd
          neon(rnd()<.26?pick(lights):shade,x+(along?offset:sign*w/2),y,z+(along?sign*d/2:offset),along?.19:.015,.14,along?.015:.19)
        }
      }
    }
  }
  function tree(x,z,height=1){
    box(0x432b3b,x,height*.35,z,.095,height*.72,.095)
    for(let j=0;j<3;j++)cyl([0x173344,0x254351,0x415869][j],x,(.44+j*.22)*height,z,(.35-j*.052)*height,height*.59,0,7)
  }
  function lamp(x,z){
    box(dark,x,.77,z,.046,1.54,.046)
    box(wall,x,1.54,z+.14,.07,.07,.35)
    neon(0xffd999,x,1.51,z+.28,.1,.06,.19)
    light(0xffac57,x,1.49,z+.28,1.42)
  }
  box(0x25223d,0,-.47,0,86,.7,84)
  for(let x=-28;x<=28;x+=3.25){
    for(let z=-25;z<=25;z+=3.4){
      if(Math.abs(x)<13&&z>-9&&z<10)continue
      if(Math.abs(z-5.6)<2)continue
      const dist=Math.hypot(x,z)
      const h=dist>17?.9+rnd()*6.2:1+rnd()*(z<0?3.9:2.3)
      tower(x+rnd()-.5,z,1.35+rnd()*1.6,h,1.5+rnd()*1.55)
    }
  }
  for(const z of [-6.7,-5.9,3.4,4.45,7.65,8.55]){
    for(let i=-18;i<=18;i++)box(0xbca0a5,i,.003,z,.52,.014,.042)
  }
  for(const x of [-12.3,-4.1,4.1,12.3]){
    for(let z=-11;z<11;z++)box(0xbe9ba4,x,0,z,.04,.01,.49)
    for(const side of [-1,1])for(let j=-3;j<=3;j++)box(0xa291ab,x+j*.235,.008,3.96+side*.97,.13,.02,.51)
  }
  for(const x of [-8.2,0,8.2]){
    box(0x665672,x,.015,-1.3,6.42,.21,7.64)
    box(0x423953,x,.13,-1.3,6.14,.06,7.38)
    for(const side of [-1,1]){
      for(let i=0;i<8;i++)tree(x+side*(2.66+rnd()*.24),1.72-i*.86,.55+rnd()*.88)
      lamp(x+side*2.7,2.17)
    }
    for(let i=0;i<3;i++){
      tower(x-2.04+i*2.08,-4.3,1.56,1+rnd()*2.1,1.12)
    }
  }
  for(let i=0;i<46;i++){
    const x=rnd()*34-17
    tree(x,9.45+rnd()*1.3,.56+rnd())
  }
  for(let i=-5;i<=5;i++){
    box(0x5c506c,i*3.3,.74,5.95,.43,1.64,.74)
    box(0x947180,i*3.3,1.37,5.95,.89,.29,1.06)
    lamp(i*3.3,7.16)
  }
  box(0x373150,0,1.6,5.95,68,.38,1.12)
  for(const z of [5.38,6.52]){
    box(0x867285,0,1.78,z,68,.1,.1)
    neon(0xff9a76,0,1.66,z,68,.027,.016)
  }
  for(let i=-60;i<=60;i++)box(0x52405b,i*.34,1.81,5.95,.075,.055,.85)
  for(const z of [5.68,6.22])box(0x9a879d,0,1.85,z,68,.06,.05)
  const town=group()
  return {town,landmarks:landmarks(),traffic:traffic()}

  function landmarks(){
    const hubs=[]
    const blue=0x5beaff, green=0xbaff73, orange=0xff764c
    {
      const x=-8.2
      box(steel,x,.39,0,5.13,.45,3.64)
      box(0x183451,x,2.03,0,4.2,3.02,3.2)
      for(let k=0;k<4;k++){
        const y=.75+.76*k
        box(0x59648c,x,y,0,4.52,.18,3.51)
        neon(blue,x,y+.1,0,4.44,.048,3.48)
        for(const s of [-1,1]){
          for(let j=-5;j<=5;j++){
            box(0x152342,x+.366*j,y+.42,1.615*s,.32,.48,.06)
            neon(rnd()<.5?0x289bcf:0x417baa,x+.366*j,y+.42,1.65*s,.245,.38,.02)
          }
          for(let j=-4;j<=4;j++)box(0x236994,x+s*2.12,y+.4,.33*j,.05,.47,.25)
        }
      }
      box(0x203754,x,3.54,0,4,.94,3.02)
      for(const s of [-1,1])for(let j=-5;j<=5;j++)neon(blue,x+.32*j,3.66,s*1.526,.1,.4,.04)
      box(0x557b9b,x,4.08,0,4.35,.16,3.34)
      neon(blue,x,4.125,0,4.38,.044,3.37)
      for(const k of [-1,0,1]){
        box(0x8899a1,x+k*.93,4.39,-.26,.78,.45,1.27)
        for(const dz of [-.58,0])cyl(0x323858,x+k*.93,4.64,dz,.26,.075)
      }
      antenna(x-1.8,4.18,-1,1.52)
      for(const side of [-1,1]){
        const z=side*1.84
        box(dark,x,2.63,z,1.63,3.21,.22)
        for(let j=0;j<3;j++){
          const y=2.27+j*.5
          neon(blue,x,y,side*1.978,1.06,.36,.035)
          box(0x1e3a62,x,y,side*2,.95,.25,.026)
          neon(blue,x-.31,y,side*2.02,.11,.11,.02)
          neon(blue,x+.25,y,side*2.02,.32,.046,.02)
        }
        light(blue,x,2.81,side*2.12,3.9,.42)
      }
      hubs.push(group())
    }
    {
      const z=-1.44
      for(let i=0;i<3;i++){
        const r=2.32-i*.19,y=.3+i*.9
        cyl(0x525869,0,y+.36,z,r,.82,r,32)
        cyl(0x283d48,0,y+.4,z,r+.015,.55,r+.015,32)
        cyl(green,0,y+.75,z,r+.05,.067,r+.05,32,true)
        cyl(0x83968b,0,y+.83,z,r+.08,.11,r+.08,32)
        for(let j=0;j<32;j++){
          const a=tau*j/32
          box(0x80958a,r*Math.sin(a),y+.37,z+r*Math.cos(a),.05,.65,.088,a)
          if(j%4===1)neon(0x88c98a,r*Math.sin(a+.095),y+.4,z+r*Math.cos(a+.095),.3,.42,.02,a+.095)
        }
      }
      ball(0x5a8980,0,2.85,z,1.72,1.02)
      for(let i=0;i<5;i++){
        const a=i*Math.PI/5
        geo(new T.TorusGeometry(1.74,.029,5,48).toNonIndexed(),0xb7cca2,0,2.85,z,1,1,1,0,a)
      }
      cyl(0x263d47,0,3.06,z,1.88,.28,1.84,32)
      cyl(green,0,3.22,z,1.84,.055,1.84,32,true)
      const telescope=(dist,len,r,c,lit=false)=>cyl(c,.77+dist*.81,3.9+dist*.586,z+.16,r,len,r,16,lit,-.944)
      telescope(.7,2.6,.43,0x36445a)
      for(const v of [1.07,1.8])telescope(v,.22,.51,0x89a296)
      telescope(1.65,.065,.52,green,true)
      telescope(2,.11,.39,green,true)
      light(green,2.5,5.16,z+.16,1.9)
      for(const sign of [1,-1]){
        const face=z+sign*2.35
        box(dark,0,1.66,face,1.58,2.62,.18)
        const tube=(x,y,w,h,angle=0)=>neon(green,x,y,face+.12*sign,w,h,.055,0,angle)
        tube(0,2.41,.56,.074)
        for(const s of [1,-1]){
          tube(s*.13,2.16,.072,.48)
          tube(s*.302,1.63,.072,.696,.53*s)
        }
        tube(0,1.32,1,.074);tube(0,1.55,.68,.085)
        light(green,0,1.76,face+.27*sign,3.3,.42)
      }
      hubs.push(group())
    }
    {
      const x=8.2
      box(0xb45d62,x,1.36,.14,4.65,2.4,3.25)
      for(const s of [-1,1]){
        for(let i=-5;i<6;i++){
          for(let y=0;y<2;y++)neon(pick([0xffae70,0xff9360,0xffc184]),x+i*.395,.84+y*1.18,.14+s*1.64,.315,.82,.056)
        }
        for(let j=-3;j<4;j++)neon(glow,x+2.34*s,1.35,.14+.438*j,.05,1.91,.32)
      }
      for(let i=0;i<3;i++){
        box(0x853e55,x,.26+i*1.17,.14,4.97,.19,3.6)
        neon(orange,x,.325+i*1.17,.14,5,.042,3.63)
      }
      box(0x9b5561,x+.81,3.11,-.35,2.04,1.12,2.06)
      box(0xd98c78,x+.81,3.7,-.35,2.24,.15,2.23)
      for(const j of [-1,0,1])neon(glow,x+.8+.55*j,3.17,.698,.46,.59,.06)
      box(0x412438,x-1,3.2,1.4,.06,1.2,.081)
      for(let j=0;j<4;j++)neon(0xff784a,x-1,3.95,1.421,1.74,.206,.213,0,j*Math.PI/4)
      light(0xff5223,x-1,3.98,1.62,3,.78)
      for(let j=-4;j<=4;j++)geo(cube,j%2===0?0xff8057:0xffddaf,x+j*.45,1.43,2.11,.449,.07,.63,.31,0,0)
      for(const s of [-1,1])light(orange,x+s*1.54,1.02,2.2,3,.48)
      hubs.push(group())
    }
    return hubs
  }
  function traffic(){
    const moving=[]
    for(let c=0;c<3;c++){
      const x=c*2.69
      box(0xd4c2ae,x,2.22,5.95,2.59,.61,.84)
      box(0x605776,x,2.55,5.95,2.48,.096,.79)
      box(0x6e6473,x+.29,2.63,5.95,1.1,.12,.51)
      for(const s of [1,-1]){
        neon(pink,x,2.08,5.95+.425*s,2.58,.093,.014)
        for(let j=-3;j<=3;j++){
          box(dark,x+j*.34,2.33,5.95+.428*s,.317,.256,.02)
          neon(j%3?0xffd799:0xffefbc,x+j*.34,2.34,5.95+.441*s,.266,.204,.02)
        }
        box(dark,x+s*1.3,2.33,5.95,.024,.26,.78)
        neon(glow,x+s*1.33,2.11,5.95,.04,.056,.58)
      }
    }
    moving.push([group(),-2.7,1.52,48])
    for(let j=0;j<16;j++){
      const dir=j%2?1:-1,z=[2.97,3.88,4.83,8.12][j%4],c=pick([pink,glow,steel,0x439ab7,0xffe8c5])
      box(c,0,.19,z,.74,.235,.38)
      box(dark,-dir*.04,.35,z,.429,.166,.35)
      box(c,-dir*.04,.45,z,.429,.058,.36)
      for(const s of [1,-1]){
        neon(0xffdf9d,dir*.38,.2,z+s*.102,.044,.074,.108)
        neon(0xff3859,-dir*.38,.2,z+s*.106,.03,.06,.09)
        for(const t of [-1,1])box(dark,t*.24,.11,z+s*.193,.15,.14,.045)
      }
      moving.push([group(),(Math.floor(j/4)-2)*10+rnd()*5,(1.2+j%4*.23)*dir,40])
    }
    return moving
  }
}
