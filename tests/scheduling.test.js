import test from 'node:test';
import assert from 'node:assert/strict';
import{freeSlot,localDate}from'../src/scheduling.js';
import{demoAssignments,demoCheckins,demoFollowups,demoNotes,demoWaitlist}from'../src/demoSeeds.js';

test('booking overlap checks session duration and allows adjacent slots',()=>{
 const booking={id:1,date:localDate(),time:'10:30',duration:50,status:'Confirmed'};
 assert.equal(freeSlot([booking],localDate(),'11:00',50),false);
 assert.equal(freeSlot([booking],localDate(),'11:20',50),true);
 assert.equal(freeSlot([booking],localDate(),'10:30',50,1),true);
 assert.equal(freeSlot([{...booking,status:'Cancelled'}],localDate(),'10:30',50),true);
});

test('demo clinical records use connected patient identifiers and dynamic dates',()=>{
 const ids=new Set(['HP-1042','HP-1038','HP-1031','HP-1017','HP-1009','HP-1025']);
 assert.equal(demoCheckins.length,30);
 assert.equal(demoNotes.length,20);
 assert.equal(demoAssignments.length,15);
 assert.equal(demoFollowups.length,12);
 assert.equal(demoWaitlist.length,8);
 for(const record of [...demoCheckins,...demoNotes,...demoAssignments,...demoFollowups])assert.ok(ids.has(record.patientId));
 assert.equal(demoCheckins[0].date,localDate());
});
