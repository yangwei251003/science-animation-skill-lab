(()=>{
const kind=document.currentScript.dataset.lab
const box=document.createElement('aside')
box.id='guided-experiment'
box.innerHTML=`<style>
#guided-experiment{position:fixed;z-index:2147483600;right:14px;bottom:16px;max-width:min(398px,92vw);font:15px/1.65 system-ui;color:#e4f6f9;text-align:left;letter-spacing:normal}
#guided-experiment details{padding:10px 15px;border-radius:15px;background:#0c2733fa;box-shadow:0 5px 20px #0019;border:1px solid #7abdbb;max-height:67dvh;overflow:auto}
#guided-experiment summary{color:#acf6e2;cursor:pointer;font-weight:bold}
#guided-experiment button,#guided-experiment select{display:inline-block;padding:7px 10px;margin:4px;border-radius:7px;color:#08373c;background:#bbf0df;cursor:pointer;border:0;font:inherit;height:auto;width:auto}
#guided-experiment input{width:100%;accent-color:#6ddfbd}
#guided-experiment output{display:block;color:#ffe1a6;white-space:pre-line;font:inherit}
#guided-experiment svg{width:100%;height:auto;display:block}
.learnlit{filter:drop-shadow(0 0 5px #f87)!important;opacity:1!important}
.learnlit path{stroke:#ff914d!important;opacity:1!important}
</style><details><summary>随堂实验</summary><div></div><output aria-live="polite"></output></details>`
document.body.append(box)
const q=s=>box.querySelector(s),view=q('div'),out=q('output')
const init=(title,body)=>{q('summary').textContent=title;view.innerHTML=body}
if(kind==='anatomy'){
 const paths=[['feed','停止常闭触点许可供电。'],['start','按启动，启动支路闭合。'],['hold','松开启动，辅助触点形成保持支路。'],['output','线圈保持得电，运行指示灯亮。']]
 init('从输入追到指示灯',paths.map(([key,text],i)=>`<button>${i+1} · ${text.slice(0,4)}</button>`).join(''))
 const light=i=>paths.forEach(([key],j)=>document.getElementById('trace-'+key).classList.toggle('learnlit',i===j))
 box.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
  document.getElementById(i===0?'stop':'start').click()
  light(i);out.textContent=paths[i][1]+' 橙色标出讲解路径，实际通断以台架为准。'
 })
 q('details').ontoggle=()=>{if(!q('details').open)light(-1)}
}
if(kind==='anima'){
 init('先预测，再冲洗','缓冲液中不再加入蛋白，边缘荧光会怎样？<br><button>显著下降</button><button>几乎不变</button>')
 box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  const wash=Array.from(document.querySelectorAll('.stage')).find(el=>el.textContent.includes('冲洗')||el.textContent.includes('洗走'))
  wash?.click()
  out.textContent=(i?'预测符合示意。':'注意游离与附着的区别。')+'游离蛋白剩约 2%，晶体边缘荧光几乎不变。已附着的蛋白仍在抑制生长。'
 })
}
if(kind==='factory'){
 init('同一批包裹 · 双线复盘','独立教学模型。每 3 秒到货，扫码需 5 秒，打包需 4 秒。改造线增加一台扫码机。<label>观察时刻<input type="range" min="0" max="110" value="40"></label><div id="tracks"></div>')
 const step=()=>{
  const time=Number(q('input').value)
  q('#tracks').replaceChildren()
  for(const n of [1,2]){
   const free=Array(n).fill(0),counts=[0,0,0];let pack=0
   for(let arrival=0;arrival<=Math.min(57,time);arrival+=3){
    const j=free.indexOf(Math.min(...free))
    const scanned=free[j]=Math.max(arrival,free[j])+5
    pack=Math.max(pack,scanned)+4
    counts[scanned>time?0:pack>time?1:2]++
   }
   q('#tracks').insertAdjacentHTML('beforeend',`<p>${n===1?'基准':'改造'} · 扫码中及排队 ${counts[0]} / 打包 ${counts[1]} / 完成 ${counts[2]}</p><div style="display:flex;height:12px">${counts.map((v,i)=>'<div style="width:'+v*5+'%;background:'+['#fa916c','#ffce6d','#66dcca'][i]+'"></div>').join('')}</div>`)
  }
  out.textContent=time+' 秒 · 扫码并行后，打包成为较慢工位。'
 }
 q('input').oninput=step;step()
}
if(kind==='machine'){
 init('剖面面积与推力差','理想模型，固定缸径 50 mm、压力 0.5 MPa。<label>杆径 <input type="range" min="5" max="45" value="20"></label><svg viewBox="0 0 310 120"><circle cx="80" cy="60" r="50" fill="#82cfc2"/><circle cx="224" cy="60" r="50" fill="#82cfc2"/><circle id="rod-area" cx="224" cy="60" fill="#ffab6c"/></svg>左为伸出，右为缩回。橙色为杆占面积。')
 const step=()=>{
  const d=Number(q('input').value),full=Math.PI*625,rod=Math.PI*d*d/4
  q('#rod-area').setAttribute('r',d)
  out.textContent=`杆径 ${d} mm · 橙色 πd²/4 = ${rod.toFixed(1)} mm²\n伸出 ${(full*.5).toFixed(1)} N · 缩回 ${((full-rod)*.5).toFixed(1)} N\n推力差 P × πd²/4 = ${(rod*.5).toFixed(1)} N`
 }
 q('input').oninput=step;step()
}
if(kind==='seecode'){
 const steps=[[0,0],[1,0],[0,0],[1,1],[0,0]]
 let previous=[0,0,0],i=0
 init('逐轮扫描 · 停止优先','模拟输入按启动、松手、同时按下依次变化。<br><button>下一轮</button><button>复位</button>')
 const run=()=>{
  const [start,stop]=steps[i],current=[start,stop,Number(!stop&&(start||previous[2]))]
  out.textContent='第 '+(i+1)+' 轮 · Q = ¬停止 ∧ (启动 ∨ 前轮 Q)\n'+current.map((v,j)=>['启动','停止','输出 Q'][j]+'　'+previous[j]+' → '+v+(v===previous[j]?'　保持':'　◆ 改变')).join('\n')
  previous=current;i=(i+1)%steps.length
 }
 q('button').onclick=run
 box.querySelectorAll('button')[1].onclick=()=>{i=0;previous=[0,0,0];run()};run()
}
if(kind==='teardown'){
 init('在整体中找它','通电后产生磁场，吸引衔铁的是哪一件？<br><button data-code="contact">主触点</button><button data-code="coil">线圈</button><button data-code="return">弹簧</button><button data-code="all">回到整体</button>')
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  const code=b.dataset.code
  document.querySelector('#catalog [data-part="'+code+'"]')?.click()
  out.textContent=code==='all'?'观察闭合位置与相邻零件。':code==='coil'?'找到线圈了。点回到整体检查相对位置。':'再试一次，注意它在断电时的作用。'
 })
}
})()
