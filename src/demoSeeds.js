import{localDate}from'./scheduling.js';
/** @type {import('./types').CheckIn[]} */
export const demoCheckins=Array.from({length:30},(_,i)=>({id:3000+i,patientId:['HP-1042','HP-1038','HP-1031','HP-1017'][i%4],date:localDate(-i),mood:['Hopeful','Calm','Worried','Tired'][i%4],sleep:['Good','Okay','Difficult'][i%3],stress:['Low','Moderate','High'][i%3],reflection:i%4===0?'Work felt demanding today, but I took a short break.':'A small reflection shared for my next appointment.',shared:true}));
/** @type {import('./types').SessionNote[]} */
export const demoNotes=Array.from({length:20},(_,i)=>({id:4000+i,patientId:['HP-1042','HP-1038','HP-1031','HP-1017','HP-1009'][i%5],date:localDate(-i-1),text:i%2?'Patient described progress with the agreed sleep routine. Review next steps together.':'Previous session discussed work pressure and a manageable evening routine.',approved:true}));
/** @type {import('./types').ActivityAssignment[]} */
export const demoAssignments=Array.from({length:15},(_,i)=>({id:5000+i,patientId:['HP-1042','HP-1038','HP-1031','HP-1017','HP-1009'][i%5],activityId:['sleep','mood','reflection','gratitude','wellbeing'][i%5],frequency:i%2?'Weekly':'Daily',status:i%3===0?'Completed':'Assigned',created:localDate(-i)}));
/** @type {import('./types').FollowUp[]} */
export const demoFollowups=Array.from({length:12},(_,i)=>({id:6000+i,patientId:['HP-1017','HP-1042','HP-1038','HP-1031','HP-1009','HP-1025'][i%6],reason:['Check in after session','Review shared update','Payment follow-up','Activity feedback'][i%4],due:localDate(i%5-1),status:i%7===0?'Completed':'Open'}));
/** @type {import('./types').WaitlistEntry[]} */
export const demoWaitlist=[['Anjali Thomas','Morning · Online'],['Rohan Pillai','This week · In person'],['Nihal Ahmed','Afternoon · Online'],['Lakshmi Nambiar','Any weekday · In person'],['Sana Mathew','Evening · Online'],['Kiran Menon','Tuesday · Online'],['Farah Basheer','Friday · In person'],['Joel Mathew','Morning · Online']].map(([name,preference],i)=>({id:7000+i,name,preference}));
