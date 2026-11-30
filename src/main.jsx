import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, Rect, Textbox, Circle, Triangle, FabricImage } from 'fabric';
import './styles.css';

const templates = [
  { id:'sunset', name:'Sunset vibes', kind:'POST', bg:'#ff6b4a', title:'SUNSET\nVIBES', sub:'SOMEWHERE, SOME TIME', colors:['#ff6b4a','#ffb45f','#572f60'] },
  { id:'matcha', name:'Matcha break', kind:'STORY', bg:'#dbe8c7', title:'a little\nmatcha break', sub:'SLOW DOWN & SIP', colors:['#dbe8c7','#55744a','#f7efd9'] },
  { id:'concert', name:'Live tonight', kind:'EVENTO', bg:'#392b72', title:'LIVE\nTONIGHT', sub:'DOORS OPEN · 8 PM', colors:['#392b72','#b5a2ff','#ff6991'] },
  { id:'quote', name:'Good things', kind:'FRASE', bg:'#f4e9dc', title:'GOOD\nTHINGS\nTAKE TIME', sub:'A NOTE TO SELF', colors:['#f4e9dc','#f0aa5c','#332c2a'] },
];
function makeScene(canvas, item) {
  canvas.clear(); canvas.backgroundColor=item.bg;
  const W=canvas.getWidth(), H=canvas.getHeight();
  const add=(obj)=>canvas.add(obj);
  if(item.id==='sunset') {
    add(new Circle({left:W*.48,top:H*.18,radius:W*.19,fill:'#ffd082',selectable:true}));
    add(new Triangle({left:-W*.05,top:H*.48,width:W*.72,height:H*.48,fill:'#8d4569',angle:0,scaleY:1.2}));
    add(new Triangle({left:W*.38,top:H*.52,width:W*.72,height:H*.5,fill:'#572f60',angle:0,scaleY:1.1}));
  } else if(item.id==='matcha') {
    add(new Circle({left:W*.65,top:H*.09,radius:W*.22,fill:'#f4efd8'}));
    add(new Circle({left:W*.71,top:H*.43,radius:W*.13,fill:'#748c5b'}));
    add(new Rect({left:W*.76,top:H*.63,width:W*.12,height:H*.16,rx:14,ry:14,fill:'#f7efd9',angle:8}));
    add(new Rect({left:W*.81,top:H*.57,width:W*.02,height:H*.1,fill:'#55744a',angle:-8}));
  } else if(item.id==='concert') {
    for(let i=0;i<6;i++) add(new Circle({left:W*(.1+i*.16),top:H*(.16+(i%2)*.08),radius:W*.035,fill:i%2?'#ff6991':'#b5a2ff',opacity:.9}));
    add(new Circle({left:W*.16,top:H*.53,radius:W*.25,fill:'#6753aa'}));
    add(new Circle({left:W*.59,top:H*.48,radius:W*.3,fill:'#211d4b'}));
  } else {
    add(new Circle({left:W*.58,top:H*.11,radius:W*.22,fill:'#f0aa5c'}));
    add(new Rect({left:W*.08,top:H*.68,width:W*.84,height:3,fill:'#332c2a',opacity:.25}));
  }
  add(new Textbox(item.title,{left:W*.08,top:H*.16,width:W*.78,fontFamily:'Georgia',fontSize:Math.round(W*.12),fontWeight:'bold',lineHeight:.88,fill:item.id==='matcha'?'#263728':item.id==='quote'?'#332c2a':'#fffaf2',charSpacing:20,editable:true}));
  add(new Textbox(item.sub,{left:W*.09,top:H*.88,width:W*.78,fontFamily:'Arial',fontSize:Math.round(W*.025),fontWeight:'bold',charSpacing:130,fill:item.id==='matcha'?'#40563b':item.id==='quote'?'#6c5b4a':'#fffaf2'}));
  canvas.renderAll();
}
function App(){
  const el=useRef(null), canvas=useRef(null), upload=useRef(null);
  const [size,setSize]=useState('post'), [selected,setSelected]=useState(null), [objects,setObjects]=useState([]), [zoom,setZoom]=useState(100), [activeTab,setActiveTab]=useState('templates'), [docName,setDocName]=useState('Meu design');
  const dims=size==='post'?[1080,1080]:size==='story'?[1080,1920]:[1200,675];
  const refresh=()=>{if(!canvas.current)return; setObjects([...canvas.current.getObjects()].filter(o=>o!==canvas.current.getActiveObject()||true).map((o,i)=>({o,i,label:o.text?.replace(/\n/g,' ')||({rect:'Forma',circle:'Círculo',triangle:'Triângulo',image:'Imagem'}[o.type]||'Elemento'),type:o.type})).reverse()); setSelected(canvas.current.getActiveObject()||null)};
  useEffect(()=>{const c=new Canvas(el.current,{width:540,height:540,backgroundColor:'#ff6b4a',preserveObjectStacking:true,selection:true}); canvas.current=c; makeScene(c,templates[0]); c.on('selection:created',refresh);c.on('selection:updated',refresh);c.on('selection:cleared',refresh);c.on('object:added',refresh);c.on('object:removed',refresh);c.on('object:modified',refresh);return()=>c.dispose()},[]);
  useEffect(()=>{if(!canvas.current)return; const c=canvas.current; c.setDimensions({width:540,height:Math.round(540*dims[1]/dims[0])}); c.getObjects().forEach(o=>o.set({scaleX:o.scaleX*(dims[0]/(size==='post'?1080:size==='story'?1080:1200)),scaleY:o.scaleY*(dims[0]/(size==='post'?1080:size==='story'?1080:1200))})); c.renderAll()},[size]);
  const applyTemplate=(t)=>{const c=canvas.current;c.clear();c.backgroundColor=t.bg;makeScene(c,t);setDocName(t.name);setSelected(null)};
  const addText=()=>{const c=canvas.current;const t=new Textbox('Seu texto aqui',{left:100,top:110,width:320,fontFamily:'Arial',fontSize:42,fontWeight:'bold',fill:'#1c1c22'});c.add(t);c.setActiveObject(t);c.renderAll();refresh()};
  const addShape=(type)=>{const c=canvas.current;let o=type==='circle'?new Circle({left:170,top:170,radius:60,fill:'#f4ad60'}):new Rect({left:160,top:170,width:150,height:110,rx:14,ry:14,fill:'#7b6af2'});c.add(o);c.setActiveObject(o);c.renderAll();refresh()};
  const setProp=(key,val)=>{if(!selected)return;selected.set(key,key==='fontSize'?Number(val):val);canvas.current.renderAll();refresh()};
  const exportPNG=()=>{const c=canvas.current; c.discardActiveObject();c.renderAll();const data=c.toDataURL({format:'png',multiplier:3});const a=document.createElement('a');a.href=data;a.download=`ara-420-${docName.toLowerCase().replace(/\s+/g,'-')}.png`;a.click()};
  const addImage=(e)=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=async()=>{const im=await FabricImage.fromURL(reader.result);im.scaleToWidth(230);im.set({left:140,top:140});canvas.current.add(im);canvas.current.setActiveObject(im);canvas.current.renderAll();refresh()};reader.readAsDataURL(file);e.target.value=''};
  const deleteSelected=()=>{const c=canvas.current;if(selected){c.remove(selected);c.discardActiveObject();c.renderAll();refresh()}};
  const reorder=(o,dir)=>{const c=canvas.current;if(!o)return;dir==='up'?c.bringObjectForward(o):c.sendObjectBackwards(o);c.renderAll();refresh()};
  return <div className="app"><header className="topbar"><div className="brand"><img src="/assets/ara-420-logo.png"/><span>STUDIO</span></div><div className="doc"><span className="dot"/><input value={docName} onChange={e=>setDocName(e.target.value)} aria-label="Nome do design"/><span className="saved">Editor no seu navegador</span></div><div className="top-actions"><button className="quiet" onClick={()=>canvas.current?.undo?.()}>↶</button><button className="quiet" onClick={()=>canvas.current?.redo?.()}>↷</button><button className="share" onClick={()=>exportPNG()}>Exportar <b>↓</b></button></div></header>
  <aside className="rail"><div className="rail-item active" onClick={()=>setActiveTab('templates')}><i>▦</i><small>Modelos</small></div><div className="rail-item" onClick={()=>setActiveTab('elements')}><i>✳</i><small>Elementos</small></div><div className="rail-item" onClick={()=>upload.current.click()}><i>▧</i><small>Uploads</small></div><div className="rail-item" onClick={()=>setActiveTab('text')}><i>T</i><small>Texto</small></div><div className="rail-item" onClick={()=>setActiveTab('layers')}><i>☷</i><small>Camadas</small></div></aside>
  <aside className="panel"><div className="panel-head"><div><p className="eyebrow">ARA 420 STUDIO</p><h2>{activeTab==='templates'?'Modelos':activeTab==='layers'?'Camadas':activeTab==='elements'?'Elementos':activeTab==='text'?'Adicionar texto':'Design'}</h2></div><button className="icon-btn">⌕</button></div>
    {activeTab==='templates'&&<><div className="search">⌕ <input placeholder="Buscar modelos"/></div><div className="chips"><button className="chip on">Todos</button><button className="chip">Posts</button><button className="chip">Stories</button></div><div className="template-grid">{templates.map(t=><button className="template" key={t.id} onClick={()=>applyTemplate(t)}><div className={'thumb '+t.id}><span>{t.title.split('\n')[0]}</span><i/></div><div className="template-label">{t.name}<small>{t.kind}</small></div></button>)}</div><div className="tip"><b>✦ Dica rápida</b><p>Comece com um modelo e deixe com a sua cara. Tudo pode ser editado.</p></div></>}
    {activeTab==='elements'&&<div className="quick-grid"><button onClick={()=>addShape('rect')}>▰<span>Retângulo</span></button><button onClick={()=>addShape('circle')}>◯<span>Círculo</span></button><button onClick={()=>addText()}>T<span>Texto</span></button><button onClick={()=>upload.current.click()}>▧<span>Imagem</span></button></div>}
    {activeTab==='text'&&<div className="text-panel"><button className="addtext" onClick={addText}>＋ Adicionar uma caixa de texto</button><p>Escolha um texto para adicionar ao seu design.</p><div className="type-sample" onClick={addText}>Título principal</div><div className="type-sample medium" onClick={addText}>Subtítulo</div><div className="type-sample small" onClick={addText}>Um pouco de texto</div></div>}
    {activeTab==='layers'&&<div className="layers">{objects.map(({o,label,i})=><button key={i} className={'layer '+(selected===o?'chosen':'')} onClick={()=>{canvas.current.setActiveObject(o);canvas.current.renderAll();refresh()}}><span>▧</span><em>{label}</em><small>⠿</small></button>)}</div>}
    <input ref={upload} type="file" accept="image/*" hidden onChange={addImage}/>
  </aside>
  <main className="workspace"><div className="canvas-top"><div className="crumb">Seus designs <span>/</span> <b>{docName}</b></div><div className="size-select"><span>Tamanho</span><select value={size} onChange={e=>setSize(e.target.value)}><option value="post">Post quadrado</option><option value="story">Story vertical</option><option value="landscape">Paisagem</option></select><span className="dimensions">{dims[0]} × {dims[1]} px</span></div></div><div className="stage"><div className="canvas-shadow"><canvas ref={el}/></div><div className="stage-hint">Clique em um elemento para editar · Arraste para mover</div></div><footer className="canvas-footer"><div className="foot-left"><button>▣</button><span>Página 1 de 1</span></div><div className="zoom"><button onClick={()=>setZoom(Math.max(50,zoom-10))}>−</button><input type="range" min="50" max="130" value={zoom} onChange={e=>setZoom(+e.target.value)}/><button onClick={()=>setZoom(Math.min(130,zoom+10))}>＋</button><b>{zoom}%</b></div><button className="full">⛶</button></footer></main>
  <aside className="inspector"><div className="inspector-head"><h3>Personalizar</h3><button className="icon-btn">···</button></div>{selected?<><label className="field-label">Texto</label>{selected.text!==undefined?<textarea value={selected.text} onChange={e=>setProp('text',e.target.value)}/>:<p className="hint">Elemento selecionado</p>}<label className="field-label">Cor</label><div className="color-row"><input type="color" value={typeof selected.fill==='string'&&selected.fill.startsWith('#')?selected.fill:'#ffffff'} onChange={e=>setProp('fill',e.target.value)}/><input className="hex" value={typeof selected.fill==='string'?selected.fill:'#ffffff'} onChange={e=>setProp('fill',e.target.value)}/></div>{selected.fontSize&&<><label className="field-label">Tamanho da fonte</label><div className="input-box"><button onClick={()=>setProp('fontSize',selected.fontSize-2)}>−</button><input type="number" value={Math.round(selected.fontSize)} onChange={e=>setProp('fontSize',e.target.value)}/><button onClick={()=>setProp('fontSize',selected.fontSize+2)}>＋</button></div><label className="field-label">Fonte</label><select className="select-field" value={selected.fontFamily||'Arial'} onChange={e=>setProp('fontFamily',e.target.value)}><option>Arial</option><option>Georgia</option><option>Courier New</option><option>Impact</option><option>Trebuchet MS</option></select></>}<div className="arrange"><label className="field-label">Posição</label><button onClick={()=>reorder(selected,'up')}>↑ Trazer para frente</button><button onClick={()=>reorder(selected,'down')}>↓ Enviar para trás</button></div><button className="delete" onClick={deleteSelected}>⌫ Excluir elemento</button></>:<div className="empty-inspector"><div className="empty-icon">✳</div><b>Seu espaço criativo</b><p>Selecione um elemento para ajustar cor, texto, tamanho e posição.</p><div className="palette"><span/><span/><span/><span/></div><small>Escolha uma cor para começar</small></div>}<div className="inspector-bottom"><span className="spark">✦</span><div><b>Feito para criar</b><small>Crie e exporte suas artes em PNG.</small></div></div></aside>
  <div className="mobile-toolbar"><button onClick={()=>setActiveTab('templates')}>▦<small>Modelos</small></button><button onClick={()=>setActiveTab('elements')}>✳<small>Elementos</small></button><button onClick={()=>addText()}>T<small>Texto</small></button><button onClick={()=>upload.current.click()}>▧<small>Uploads</small></button><button onClick={()=>setActiveTab('layers')}>☷<small>Camadas</small></button></div></div>
}

createRoot(document.getElementById('root')).render(<App/>);
