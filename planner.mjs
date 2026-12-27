export function plan(tasks, capacity, today) {
  if (!Number.isInteger(capacity) || capacity < 15 || capacity > 720) throw Error('Daily capacity must be 15–720 minutes');
  const date=(s)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Invalid date');const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)throw Error('Invalid date');return d};
  const start=date(today), remaining=new Map(), days=new Map(), warnings=[];
  const sorted=tasks.filter(t=>!t.done).map(t=>{date(t.due);if(!Number.isInteger(t.minutes)||t.minutes<15||t.minutes>10080)throw Error('Invalid task duration');return t}).sort((a,b)=>a.due.localeCompare(b.due)||b.priority-a.priority||a.id.localeCompare(b.id));
  for(const t of sorted){
    let left=t.minutes, due=date(t.due);
    if(due<start){warnings.push({id:t.id,title:t.title,minutes:left,reason:'Past due'});continue;}
    const limit=Math.min(90,Math.round((due-start)/86400000)+1);
    for(let i=0;i<limit&&left;i++){
      const key=new Date(+start+i*86400000).toISOString().slice(0,10);
      const d=days.get(key)||{date:key,used:0,items:[]};
      const amount=Math.min(capacity-d.used,left);
      if(amount){d.used+=amount;d.items.push({id:t.id,title:t.title,minutes:amount});days.set(key,d);left-=amount}
    }
    if(left)warnings.push({id:t.id,title:t.title,minutes:left,reason:'Insufficient available time before deadline or 90-day planning horizon'});
    remaining.set(t.id,left);
  }
  return {days:[...days.values()].sort((a,b)=>a.date.localeCompare(b.date)),warnings};
}
