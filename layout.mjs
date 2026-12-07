export function prepare(code,size,numbers){
  if(!Number.isInteger(size)||size<12||size>28)throw Error('Invalid font size');
  const lines=code.replace(/\r\n?/g,'\n').replace(/\t/g,'    ').split('\n');
  if(lines.length>100||lines.some(l=>Array.from(l).length>180))throw Error('Limit: 100 lines, 180 characters per line');
  return {lines,lineHeight:Math.ceil(size*1.5),gutter:numbers?String(lines.length).length+2:0};
}
