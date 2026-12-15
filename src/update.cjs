const fs=require('node:fs'),{execFileSync}=require('node:child_process')
const {github,fetchLC}=require('./data.cjs')
const state=require('../stats.json')
const today=new Date(Date.now()+19800000).toISOString().slice(0,10)
function card(name,url,alt){
 return '<p><a href="'+url+'"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/'+name+'.png"><img src="./assets/'+name+'.gif" width="100%" alt="'+alt+'"></picture></a></p>'
}
async function update(){
 const offline=process.argv.includes('--offline')
 let failed=false
 await Promise.all(Object.entries({github,leetcode:fetchLC}).map(async ([key,get])=>{
  const {checked,...last}=state[key]
  let next=last
  if(!offline){
   try{next=await get()}
   catch(err){console.warn('::warning::Keeping previous '+key+' values. '+err.message.split('\n')[0]);failed=true;return}
   state[key]={...next,checked:today}
  }
  console.log(key,next)
  const changed=Object.keys(next).some(k=>k!=='through'&&next[k]!==last[k])
  if(offline||changed||process.env.FORCE_RENDER==='true'||['gif','png'].some(ext=>!fs.existsSync('assets/'+key+'.'+ext)))
   execFileSync('bash',['src/render.sh',key,JSON.stringify(next)],{stdio:'inherit'})
 }))
 const {github:g,leetcode:l}=state
 const content=[
  card('leetcode','https://leetcode.com/u/Akshat6111/',l.solved+' solved · '+l.easy+' Easy · '+l.medium+' Medium · '+l.hard+' Hard · '+l.active+' active days · '+l.streak+' day longest streak'),
  card('github','https://github.com/Akshat6111?tab=repositories',g.repos+' public repositories · '+g.contrib+' contributions on '+g.days+' days · '+g.js+' JavaScript · '+g.py+' Python · '+g.other+' other'),
  '<sub>LeetCode checked '+l.checked+' · GitHub checked '+g.checked+' · Contributions over 365 days ending '+g.through+'</sub>'
 ].join('\n\n')
 const md=fs.readFileSync('README.md','utf8'),region=/<!-- stats:start -->[\s\S]*?<!-- stats:end -->/
 if(!region.test(md))throw Error('README stats markers missing')
 fs.writeFileSync('README.md',md.replace(region,'<!-- stats:start -->\n'+content+'\n<!-- stats:end -->'))
 fs.writeFileSync('stats.json',JSON.stringify(state,null,2)+'\n')
 if(failed)process.exitCode=2
}
update().catch(e=>{console.error(e);process.exitCode=1})
