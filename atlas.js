// Passages are ordered by their place in the canon. Descriptions are editorial summaries.
const links = [
 ['The promise to Abraham','Genesis 22:18','Galatians 3:16','Reference','Paul identifies Christ as the offspring through whom the promise to Abraham reaches the nations.',0,9],
 ['The Passover lamb','Exodus 12:46','John 19:36','Typology','John connects the unbroken bones of Jesus at his death with Scripture. The Passover instructions prescribe that the bones of the lamb remain whole.',1,5],
 ['Lifted up in the wilderness','Numbers 21:8–9','John 3:14–15','Typology','Jesus compares the lifting up of the bronze serpent by Moses to the lifting up of the Son of Man.',2,4],
 ['The prophet like Moses','Deuteronomy 18:15','Acts 3:22–26','Prophecy','Peter recalls Moses’ promise of a prophet and calls his listeners to heed the servant whom God raised up.',3,6],
 ['The rejected stone','Psalm 118:22','Mark 12:10–12','Reference','Jesus quotes the psalm about builders rejecting the stone that becomes the cornerstone after telling the parable of the tenants.',4,3],
 ['A child called Immanuel','Isaiah 7:14','Matthew 1:22–23','Prophecy','Matthew reads the sign of Immanuel in Isaiah in light of the birth of Jesus.',5,0],
 ['The suffering servant','Isaiah 53:7–8','Acts 8:32–35','Prophecy','An Ethiopian official asks whom Isaiah describes. Philip begins with the passage about the suffering servant and tells him about Jesus.',6,7],
 ['The ruler from Bethlehem','Micah 5:2','Matthew 2:4–6','Prophecy','When Herod asks where the Messiah will be born, the chief priests and scribes point to Bethlehem.',7,1],
 ['A king riding on a donkey','Zechariah 9:9','Matthew 21:4–5','Prophecy','Matthew relates Jesus’ entry into Jerusalem to Zechariah’s description of a humble king arriving on a donkey.',8,2]
];
const views=['Rainbow','Network','Matrix'];
let view=views[0];
const byId=id=>document.getElementById(id);
function openLink(i){
 const [title,old,newer,type,note]=links[i];
 byId('detail').innerHTML='<small>'+type.toUpperCase()+'</small><h2>'+title+'</h2><div class="refs">'+old+' → '+newer+'</div><p>'+note+'</p>';
 for(const ref of [old,newer]){
  const heading=document.createElement('h3'), quote=document.createElement('blockquote');
  heading.textContent=ref;
  quote.textContent=passages[ref];
  byId('detail').append(heading,quote);
 }
 const source=document.createElement('a');
 source.href='https://github.com/evalrjcom/jesus-centric-kjv/blob/89b0521f84ff8bfe6570015887d1556ebcb4b1d3/docs/jesus_centric_kjv_all66.txt';
 source.textContent='Source · Jesus Centric KJV ↗';
 byId('detail').append(source);
 document.querySelector('dialog').showModal();
}
function render(){
 const chosen=links.map((v,i)=>i).filter(i=>byId('filter').selectedIndex===0||links[i][3]===byId('filter').value);
 byId('views').innerHTML=views.map(v=>'<button aria-pressed="'+(view===v)+'" class="'+(view===v?'active':'')+'">'+v+'</button>').join('');
 const marks=[];
 chosen.forEach(i=>{
 const [title,old,newer,type,note,a,b]=links[i],x=20+a*55,y=610+b*51,hue=335+i*38;
 let shape='';
 if(view==='Rainbow'){
 for(let j=0;j<26;j++){
 const start=x+j*1.45,end=y+j*1.3,height=(end-start)*.245;
 shape+='<path d="M '+start+' 245 A '+(end-start)/2+' '+height+' 0 0 1 '+end+' 245" fill="none" stroke="hsl('+(hue+j*.8)+' 83% 70%)" opacity=".70"/>';
 }
 }else if(view==='Network'){
 shape='<path d="M '+x+' 190 C '+x+' 35 '+y+' 210 '+y+' 65" fill="none" stroke="hsl('+hue+' 80% 72%)" stroke-width="3"/><circle cx="'+x+'" cy="190" r="6"/><circle cx="'+y+'" cy="65" r="6"/>';
 }else{
 shape='<rect x="'+(190+b*80)+'" y="'+(6+a*27)+'" width="68" height="22" rx="3" fill="hsl('+hue+' 70% 66%)"/><text x="20" y="'+(23+a*27)+'">'+old+'</text><text x="'+(190+b*80)+'" y="266" font-size="11">'+newer+'</text>';
 }
 marks.push('<g data-index="'+i+'" fill="#dce2d9" style="cursor:pointer;font-family:monospace"><title>'+old+' → '+newer+'</title>'+shape+'</g>');
 });
 if(view==='Rainbow') for(let i=0;i<480;i++){let h=4+13*Math.abs(Math.sin(i*13)*Math.cos(i*.3));marks.push('<path stroke="#abb4ac" opacity=".7" d="M '+(20+i*2.2)+' 246 v '+h+'"/>');}
 byId('map').innerHTML=marks.join('');
 byId('cards').innerHTML=chosen.map(i=>{const [title,o,n,t]=links[i];return '<button class="card" data-index="'+i+'"><span class="tag">'+t.toUpperCase()+'</span><h3>'+title+'</h3><span class="refs">'+o+' → '+n+'</span><footer>Explore connection <span>↗</span></footer></button>';}).join('');
}
byId('views').onclick=e=>{if(e.target.tagName==='BUTTON'){view=e.target.textContent;render();}};
document.onclick=e=>{const item=e.target.closest('[data-index]');if(item)openLink(Number(item.dataset.index));};
byId('close').onclick=()=>document.querySelector('dialog').close();
byId('filter').onchange=render;
render();
