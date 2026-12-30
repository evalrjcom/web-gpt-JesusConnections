// Passages are ordered by their place in the canon. Descriptions are editorial summaries.
const links = [
 ["The promise to Abraham", "Genesis 22:18", "Galatians 3:16", "Reference", "Paul identifies Christ as the offspring through whom the promise to Abraham reaches the nations.", 0, 23],
 ["The Passover lamb", "Exodus 12:46", "John 19:36", "Typology", "John connects the unbroken bones of Jesus at his death with Scripture. The Passover instructions prescribe that the bones of the lamb remain whole.", 1, 19],
 ["Bread in the wilderness", "Exodus 16:4", "John 6:31–35", "Typology", "After the crowd recalls the manna, Jesus turns their attention to the Father who gives bread from heaven and identifies himself as the bread of life.", 2, 16],
 ["Lifted up in the wilderness", "Numbers 21:8–9", "John 3:14–15", "Typology", "Jesus compares the lifting up of the bronze serpent by Moses to the lifting up of the Son of Man.", 3, 15],
 ["The prophet like Moses", "Deuteronomy 18:15", "Acts 3:22–26", "Prophecy", "Peter recalls Moses’ promise of a prophet and calls his listeners to heed the servant whom God raised up.", 4, 21],
 ["Hope beyond the grave", "Psalm 16:10", "Acts 2:29–32", "Prophecy", "Peter distinguishes David, whose tomb his listeners know, from the risen Christ whose body escaped corruption.", 5, 20],
 ["Lots cast for his clothing", "Psalm 22:18", "John 19:23–24", "Prophecy", "John sees the psalmist’s words fulfilled when the soldiers divide Jesus’ clothes and draw lots for his coat.", 6, 17],
 ["Zeal for the temple", "Psalm 69:9", "John 2:15–17", "Reference", "After Jesus drives the traders out of the temple, his disciples remember the psalmist’s words about zeal for God’s house.", 7, 14],
 ["The Lord at God’s right hand", "Psalm 110:1", "Mark 12:35–37", "Reference", "Jesus quotes David’s address to his Lord and asks how the Messiah can also be David’s son.", 8, 10],
 ["A priest like Melchizedek", "Psalm 110:4", "Hebrews 7:15–17", "Prophecy", "Hebrews quotes the oath in the psalm to explain how Jesus holds a lasting priesthood.", 9, 24],
 ["The rejected stone", "Psalm 118:22", "Mark 12:10–12", "Reference", "Jesus quotes the psalm about builders rejecting the stone that becomes the cornerstone after telling the parable of the tenants.", 10, 9],
 ["A child called Immanuel", "Isaiah 7:14", "Matthew 1:22–23", "Prophecy", "Matthew reads the sign of Immanuel in Isaiah in light of the birth of Jesus.", 11, 0],
 ["Light in Galilee", "Isaiah 9:1–2", "Matthew 4:13–16", "Prophecy", "Matthew pairs Jesus’ move to Capernaum with Isaiah’s image of light dawning on people in darkness in the northern lands.", 12, 4],
 ["Bearing our infirmities", "Isaiah 53:4", "Matthew 8:16–17", "Prophecy", "Matthew invokes Isaiah’s servant as he describes Jesus healing the sick who are brought to him.", 13, 5],
 ["The suffering servant", "Isaiah 53:7–8", "Acts 8:32–35", "Prophecy", "An Ethiopian official asks whom Isaiah describes. Philip begins with the passage about the suffering servant and tells him about Jesus.", 14, 22],
 ["Numbered with transgressors", "Isaiah 53:12", "Luke 22:37", "Prophecy", "Before his arrest, Jesus quotes Isaiah’s words about being counted among transgressors and applies them to himself.", 15, 13],
 ["Good news for the poor", "Isaiah 61:1–2", "Luke 4:17–21", "Prophecy", "Jesus reads from Isaiah in the synagogue at Nazareth and tells his listeners that the scripture is fulfilled in their hearing.", 16, 12],
 ["Rachel weeping", "Jeremiah 31:15", "Matthew 2:16–18", "Reference", "Matthew recalls Rachel’s lament in Jeremiah to give voice to the grief of families in Bethlehem after Herod orders the children killed.", 17, 3],
 ["Called out of Egypt", "Hosea 11:1", "Matthew 2:14–15", "Typology", "Hosea remembers Israel’s exodus as the calling of God’s son. Matthew hears that history echoed in the child Jesus’ journey through Egypt.", 18, 2],
 ["The sign of Jonah", "Jonah 1:17", "Matthew 12:39–40", "Typology", "Jesus compares Jonah’s three days in the fish with the time the Son of Man will spend in the earth.", 19, 7],
 ["The ruler from Bethlehem", "Micah 5:2", "Matthew 2:4–6", "Prophecy", "When Herod asks where the Messiah will be born, the chief priests and scribes point to Bethlehem.", 20, 1],
 ["A king riding on a donkey", "Zechariah 9:9", "Matthew 21:4–5", "Prophecy", "Matthew relates Jesus’ entry into Jerusalem to Zechariah’s description of a humble king arriving on a donkey.", 21, 8],
 ["They shall look on the pierced one", "Zechariah 12:10", "John 19:34–37", "Prophecy", "After describing the spear wound in Jesus’ side, John quotes the passage about looking on the one who was pierced.", 22, 18],
 ["The scattered flock", "Zechariah 13:7", "Mark 14:27–28", "Prophecy", "Jesus quotes the striking of the shepherd to explain why his disciples will scatter, then promises to meet them again in Galilee.", 23, 11],
 ["The messenger ahead", "Malachi 3:1", "Matthew 11:9–10", "Reference", "Speaking about John the Baptist, Jesus quotes the promise of a messenger sent ahead to prepare the way.", 24, 6]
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
 const bookOf=ref=>ref.slice(0,ref.lastIndexOf(' '));
 const columns=[...new Set([...links].sort((a,b)=>a[6]-b[6]).map(row=>bookOf(row[2])))];
 const matrix=view==='Matrix';
 byId('map').setAttribute('viewBox','0 0 1100 '+(matrix?48+chosen.length*24:270));
 if(matrix) columns.forEach((book,j)=>marks.push('<text x="'+(190+j*880/columns.length)+'" y="20" fill="#dce2d9">'+book+'</text>'));
 chosen.forEach(i=>{
 const [title,old,newer,type,note,a,b]=links[i],x=20+a*450/(links.length-1),y=600+b*450/(links.length-1),hue=335+i*38;
 let shape='';
 if(view==='Rainbow'){
 for(let j=0;j<12;j++){
 const start=x+j*1.45,end=y+j*1.3,height=(end-start)*.218;
 shape+='<path d="M '+start+' 245 A '+(end-start)/2+' '+height+' 0 0 1 '+end+' 245" fill="none" stroke="hsl('+(hue+j*.8)+' 83% 70%)" opacity=".70"/>';
 }
 }else if(view==='Network'){
 shape='<path d="M '+x+' 190 C '+x+' 35 '+y+' 210 '+y+' 65" fill="none" stroke="hsl('+hue+' 80% 72%)" stroke-width="3"/><circle cx="'+x+'" cy="190" r="6"/><circle cx="'+y+'" cy="65" r="6"/>';
 }else{
 const rowY=32+chosen.indexOf(i)*24;
 const colX=190+columns.indexOf(bookOf(newer))*880/columns.length;
 shape='<rect x="'+colX+'" y="'+rowY+'" width="80" height="20" rx="3" fill="hsl('+hue+' 70% 66%)"/><text x="20" y="'+(rowY+15)+'">'+old+'</text><text x="'+(colX+4)+'" y="'+(rowY+15)+'" fill="#161b1c">'+newer.split(' ').pop()+'</text>';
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
