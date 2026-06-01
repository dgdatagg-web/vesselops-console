fetch('public-index.json').then(r=>r.json()).then(data=>{
  document.getElementById('doctrine').textContent=data.doctrine;
  document.getElementById('summary').textContent=data.summary;
  document.getElementById('roadmap').innerHTML=data.roadmap.map(x=>'<div class="card"><span class="badge">'+x.phase+'</span><strong>'+x.title+'</strong><p class="muted">'+x.status+' — '+x.note+'</p></div>').join('');
  document.getElementById('timeline').innerHTML=(data.timeline||[]).map(t=>'<div class="timeline"><div class="time">'+new Date(t.timestamp).toLocaleString()+'</div><strong>'+t.title+'</strong><p class="muted">'+t.kind+' · '+(t.job_id||'VesselOps')+' · '+t.safety+'</p><p>'+t.summary+'</p></div>').join('');
  document.getElementById('jobs').innerHTML=data.jobs.map(j=>'<div class="card"><h3>'+j.id+'</h3><p><span class="badge">'+j.type+'</span><span class="badge">'+j.status+'</span></p><p>'+j.goal+'</p><p class="muted">Safety: '+j.safety+'</p><p class="muted">Approval: '+j.approval_summary+'</p><p class="muted">Next: '+(j.next_action||'none')+'</p><ul>'+j.artifact_summaries.map(a=>'<li>'+a.label+'</li>').join('')+'</ul></div>').join('');
  document.getElementById('notes').innerHTML=data.notes.map(n=>'<div class="card"><h3>'+n.title+'</h3><p>'+n.body+'</p></div>').join('');
});