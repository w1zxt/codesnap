import {prepare} from './layout.mjs';
const $=id=>document.getElementById(id);
const themes={violet:['#6753b9','#d498cb','#201a33','#f2eafb','#a49ab9'],ocean:['#236f98','#55bdad','#102a38','#e1f4fa','#82aabb'],paper:['#e5c4a4','#f3e7d5','#fff9ed','#25211f','#8b7563']};
function render(){
  try{
    const size=Number($('size').value),data=prepare($('code').value,size,$('numbers').checked),theme=themes[$('theme').value],c=$('canvas');
    const ctx=c.getContext('2d');const font=size+'px monospace';ctx.font=font;
    const longest=Math.max(220,ctx.measureText($('name').value).width,...data.lines.map(l=>ctx.measureText(l).width));
    const gap=data.gutter*ctx.measureText('0').width;
    c.width=Math.ceil(longest+gap+128);c.height=128+data.lines.length*data.lineHeight;
    if(c.width>6000||c.height>6000)throw Error('Image too large');
    const gradient=ctx.createLinearGradient(0,0,c.width,c.height);gradient.addColorStop(0,theme[0]);gradient.addColorStop(1,theme[1]);ctx.fillStyle=gradient;ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle=theme[2];ctx.beginPath();ctx.roundRect(32,32,c.width-64,c.height-64,16);ctx.fill();
    ['#f57983','#edc56b','#77d2a4'].forEach((color,i)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(54+i*18,57,5,0,Math.PI*2);ctx.fill()});
    ctx.font='14px system-ui';ctx.fillStyle=theme[4];ctx.fillText($('name').value,110,62);
    ctx.font=font;ctx.textBaseline='top';
    data.lines.forEach((line,i)=>{const y=90+i*data.lineHeight;if(data.gutter){ctx.fillStyle=theme[4];ctx.fillText(String(i+1),52,y)}ctx.fillStyle=theme[3];ctx.fillText(line,52+gap,y)});
    $('status').textContent=c.width+' × '+c.height+' px';$('save').disabled=false;
  }catch(e){$('status').textContent=e.message;$('save').disabled=true}
}
for(const id of ['name','theme','size','numbers','code'])$(id).oninput=render;
$('save').onclick=()=>{$('canvas').toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='codesnap.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},'image/png')};render();
