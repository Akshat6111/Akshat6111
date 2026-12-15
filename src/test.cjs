const test=require('node:test'),assert=require('node:assert/strict')
const {cityLevel,badge,languages,leetcode,calendar}=require('./data.cjs')
const make=(e,m,h,total=e+m+h)=>({data:{matchedUser:{userCalendar:{totalActiveDays:174,streak:57},submitStatsGlobal:{acSubmissionNum:['Hard','All','Medium','Easy'].map((difficulty,i)=>({difficulty,count:[h,total,m,e][i]}))}}}})
test('each difficulty changes independently',()=>{
 for(const [e,m,h] of [[93,97,16],[92,98,16],[92,97,17]]){
  assert.deepEqual(leetcode(make(e,m,h)),{easy:e,medium:m,hard:h,solved:206,active:174,streak:57})
 }
})
test('reject partial responses',()=>{
 assert.throws(()=>leetcode(make(92,97,0,205)))
 assert.throws(()=>leetcode({data:{matchedUser:null}}))
 assert.throws(()=>calendar(''))
})
test('milestones are independent',()=>{
 assert.deepEqual([50,51,101,251,501,1001].map(cityLevel),[0,1,2,3,4,5])
 assert.deepEqual([249,250,500,750,1000].map(badge),[0,1,2,3,4])
})
test('all primary languages counted',()=>{
 assert.deepEqual(languages(['JavaScript','Python',null,'CSS'].map((language,id)=>({language,id}))),{repos:4,js:1,py:1,other:2})
})
test('rolling calendar counts days and contributions separately',()=>{
 const html=Array.from({length:367},(_,i)=>{
 const d=new Date(Date.UTC(2025,0,1+i)).toISOString().slice(0,10)
 return '<td data-date="'+d+'" id="x'+i+'"></td><tool-tip for="x'+i+'">'+(i===0?10:i===3?1:i===9?3:'No')+' contributions on date</tool-tip>'
 }).reverse().join('')
 assert.deepEqual(calendar(html),{days:2,contrib:4,through:'2026-01-02'})
})
