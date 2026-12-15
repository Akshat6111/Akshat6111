const {execFile}=require('node:child_process')
const run=require('node:util').promisify(execFile)
const account='Akshat6111'
async function request(url,...args){
 const {stdout}=await run('curl',['-fsSL','--max-time','35','--retry','2','--retry-delay','4','-H','Accept-Language: en-US',url,...args],{maxBuffer:8e6})
 return stdout
}
function count(n){
 if(!Number.isSafeInteger(n)||n<0)throw Error('Invalid or missing count')
 return n
}
function leetcode(json){
 const u=json.data?.matchedUser
 if(!u||json.errors?.length)throw Error('LeetCode response incomplete')
 const counts=Object.fromEntries(u.submitStatsGlobal.acSubmissionNum.map(r=>[r.difficulty,count(r.count)]))
 const {All:solved,Easy:easy,Medium:medium,Hard:hard}=counts
 if(!solved||solved!==easy+medium+hard)throw Error('Inconsistent LeetCode totals')
 return {solved,easy,medium,hard,active:count(u.userCalendar.totalActiveDays),streak:count(u.userCalendar.streak)}
}
function calendar(html){
 const dates=new Map()
 for(const [_,date,id] of html.matchAll(/<td\b[^>]*data-date="([\d-]+)"[^>]*\bid="([^"]+)"/g)) dates.set(id,date)
 const n=new Map()
 for(const [_,id,val] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi)){
   if(dates.has(id))n.set(dates.get(id),val.toLowerCase()==='no'?0:count(Number(val.replaceAll(',',''))))
 }
 if(n.size!==dates.size||n.size<365||n.size>372)throw Error('Incomplete GitHub contribution calendar')
 const rows=[...n].sort().slice(-365)
 return {contrib:rows.reduce((a,r)=>a+r[1],0),days:rows.filter(r=>r[1]).length,through:rows.at(-1)[0]}
}
function languages(list){
 if(!list.length||new Set(list.map(r=>r.id)).size!==list.length) throw Error('Invalid public repository list')
 const js=list.filter(r=>r.language==='JavaScript').length,py=list.filter(r=>r.language==='Python').length
 return {repos:list.length,js,py,other:list.length-js-py}
}
async function github(){
 const list=[]
 for(let page=1;;page++){
  const rows=JSON.parse(await request('https://api.github.com/users/'+account+'/repos?type=owner&per_page=100&page='+page))
  if(!Array.isArray(rows))throw Error('GitHub repository request failed')
  list.push(...rows)
  if(rows.length<100)break
 }
 return {...languages(list),...calendar(await request('https://github.com/users/'+account+'/contributions'))}
}
async function fetchLC(){
 const query='{matchedUser(username: "'+account+'"){userCalendar{streak totalActiveDays} submitStatsGlobal {acSubmissionNum{difficulty count}}}}'
 return leetcode(JSON.parse(await request('https://leetcode.com/graphql/','-H','Content-Type: application/json','-H','Referer: https://leetcode.com/u/'+account+'/','-d',JSON.stringify({query}))))
}
const cityLevel=n=>[51,101,251,501,1001].filter(x=>n>=x).length
const badge=n=>[250,500,750,1000].filter(x=>n>=x).length
module.exports={github,fetchLC,leetcode,calendar,languages,cityLevel,badge}
