export function skyline(){
  let seed=651
  const r=()=>((seed=seed*16807%2147483647)/2147483647)
  let clouds='', blocks='', stars=''
  for(let i=0;i<120;i++){
    const x=r()*1600,y=r()*340
    stars+=`<circle cx="${x|0}" cy="${y|0}" r="${r()>.9?1.25:.65}" opacity="${r()*.75+.2}"/>`
  }
  for(let i=0;i<24;i++){
    const x=(r()*1800-200)|0,y=180+(r()*230|0),w=40+(r()*280|0),h=3+(r()*13|0)
    clouds+=`<path transform="translate(${x} ${y}) scale(${w/100} ${h/10})" d="M0 10 15 8 25 7 28 4 42 3 50 0 55 0 65 4 80 6 95 8 100 10Z" fill="${i%3?'#ffaf92':'#9c517d'}" opacity=".33"/>`
  }
  for(let level=0;level<3;level++){
    let x=-10
    while(x<1610){
      const w=12+(r()*44|0), h=25+(r()*95|0)+(x<320||x>1350?45:0)+(r()<.08?68:0)
      const y=490+level*39-h
      blocks+=`<g fill="${['#ab597a','#77466c','#463659'][level]}"><rect x="${x}" y="${y}" width="${w+1}" height="${h+100}"/>`
      if(r()<.5)blocks+=`<rect x="${x+5}" y="${y-7}" width="${w-10}" height="9"/><path d="M${x+6} ${y}v-${r()*38|0}" stroke="${level===0?'#ab597a':'#77466c'}" stroke-width="2"/>`
      for(let a=0;a<6;a++)blocks+=`<rect x="${x+3+(r()*(w-6)|0)}" y="${y+4+(r()*h|0)}" width="${r()*5+1|0}" height="2" fill="#ffbc97" opacity=".55"/>`
      blocks+='</g>'
      x+=w
    }
  }
  return `<div class="sun"></div><svg viewBox="0 0 1600 1000" preserveAspectRatio="none"><g fill="#fff">${stars}</g>${clouds}${blocks}</svg>`
}
