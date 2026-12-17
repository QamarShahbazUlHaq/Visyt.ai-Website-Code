'use strict';
const examples=[["“Can I arrange an eye test at home for my mum?”", "“I can help with that. Let’s check her details and find a suitable visit window.”", "Booking details ready for the office", "Home eye test · Margaret Doyle · Ealing", "Visit request captured"], ["“Could we move Thursday’s appointment?”", "“Let’s check the appointment and the available times. I’ll record the change for your team.”", "Appointment change recorded", "Customer request · new time to be confirmed", "Office follow-up ready"], ["“I need to speak to someone about yesterday’s visit.”", "“Of course. I’ll pass your request and the details to the office team.”", "A person takes it from here", "Context shared · office callback requested", "Human handover requested"]];
const previews={"office": "<div class=\"lp-browser\"><div class=\"lp-browser-bar\"><span class=\"lp-dots\"><i></i><i></i><i></i></span><span>visyt.</span><span class=\"lp-mini-avatar\">JM</span></div><div class=\"lp-browser-body\"><div class=\"lp-preview-heading\"><div><span>YOUR WORKSPACE</span><h3>Today, in view.</h3></div><span class=\"lp-mini-booking\">+ New booking</span></div><div class=\"lp-preview-metrics\"><div><span>Visits today</span><b>7</b></div><div><span>Completed</span><b>2</b></div><div><span>On the road</span><b>1</b></div></div><div class=\"lp-preview-route\"><div><b>Sarah’s route</b><span class=\"lp-on-time\">● On time</span></div><svg class=\"lp-map\" viewBox=\"0 0 420 170\" role=\"img\" aria-label=\"Illustrative route with five ordered stops\"><rect width=\"420\" height=\"170\" fill=\"#eef1ef\"></rect><path d=\"M0 135C100 90 240 190 420 110\" stroke=\"#ccdfff\" stroke-width=\"25\" fill=\"none\"></path><path d=\"M0 35h420M0 88h420M45 0v170M145 0v170M265 0v170M375 0v170\" stroke=\"#fff\" stroke-width=\"12\"></path><path d=\"M0 35h420M0 88h420M45 0v170M145 0v170M265 0v170M375 0v170\" stroke=\"#e1e6e3\" stroke-width=\"2\"></path><rect x=\"173\" y=\"46\" width=\"57\" height=\"29\" rx=\"7\" fill=\"#d4e3d0\"></rect><rect x=\"291\" y=\"104\" width=\"46\" height=\"47\" rx=\"8\" fill=\"#d4e3d0\"></rect><path d=\"M70 111 112 58 210 88 299 39 353 108\" stroke=\"#066be7\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><g><circle cx=\"70\" cy=\"111\" r=\"12\" fill=\"#046bdb\" stroke=\"#046bdb\" stroke-width=\"2\"></circle><text x=\"70\" y=\"115\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"white\">1</text></g><g><circle cx=\"112\" cy=\"58\" r=\"12\" fill=\"white\" stroke=\"#046bdb\" stroke-width=\"2\"></circle><text x=\"112\" y=\"62\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#046bdb\">2</text></g><g><circle cx=\"210\" cy=\"88\" r=\"12\" fill=\"white\" stroke=\"#046bdb\" stroke-width=\"2\"></circle><text x=\"210\" y=\"92\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#046bdb\">3</text></g><g><circle cx=\"299\" cy=\"39\" r=\"12\" fill=\"white\" stroke=\"#046bdb\" stroke-width=\"2\"></circle><text x=\"299\" y=\"43\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#046bdb\">4</text></g><g><circle cx=\"353\" cy=\"108\" r=\"12\" fill=\"white\" stroke=\"#046bdb\" stroke-width=\"2\"></circle><text x=\"353\" y=\"112\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#046bdb\">5</text></g></svg></div><div class=\"lp-preview-progress\"><span class=\"lp-mini-avatar\">SA</span><div><b>Sarah Ahmed</b><span>2 of 7 visits complete</span><i><em></em></i></div><span>On the road ↗</span></div></div></div><div class=\"lp-floating-note\"><span>✓</span><div><b>Visit update received.</b><p>Visit updates, shared with your team.</p></div></div><div class=\"lp-phone \" aria-label=\"Illustrative optician app\"><div class=\"lp-phone-top\"><span>9:41</span><i></i><span>••• ▰</span></div><div class=\"lp-phone-content\"><p class=\"lp-phone-date\">THURSDAY 8 OCTOBER</p><h3>Good morning,<br>Sarah.</h3><div class=\"lp-phone-totals\"><span><b>7</b>Visits</span><span><b>2</b>Done</span><span><b>1h 50</b>Driving</span></div><div class=\"lp-next\"><small>NEXT VISIT</small><h4>10:00 – 11:00</h4><p>Arrive about 10:05</p><div class=\"lp-next-divider\"></div><b>Mrs Margaret Doyle</b><p>14 Elm Road, Ealing W5</p><span class=\"lp-preview-button\">Start driving <svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M5 12h14m-6-6 6 6-6 6\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg></span></div><div class=\"lp-phone-later\"><b>Later today</b><span>View route →</span></div><div class=\"lp-later-row\"><span>11:00</span><b>Mr Bell</b><i>›</i></div><div class=\"lp-later-row\"><span>13:00</span><b>Mr Aziz</b><i>›</i></div></div><div class=\"lp-phone-nav\"><span class=\"lp-phone-active\">◷<small>Today</small></span><span>↗<small>Route</small></span><span>♧<small>Alerts</small></span><span>○<small>Me</small></span></div></div>", "optician": "<div class=\"lp-phone-halo\"></div><div class=\"lp-phone lp-phone-large\" aria-label=\"Illustrative optician app\"><div class=\"lp-phone-top\"><span>9:41</span><i></i><span>••• ▰</span></div><div class=\"lp-phone-content\"><p class=\"lp-phone-date\">THURSDAY 8 OCTOBER</p><h3>Good morning,<br>Sarah.</h3><div class=\"lp-phone-totals\"><span><b>7</b>Visits</span><span><b>2</b>Done</span><span><b>1h 50</b>Driving</span></div><div class=\"lp-next\"><small>NEXT VISIT</small><h4>10:00 – 11:00</h4><p>Arrive about 10:05</p><div class=\"lp-next-divider\"></div><b>Mrs Margaret Doyle</b><p>14 Elm Road, Ealing W5</p><span class=\"lp-preview-button\">Start driving <svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M5 12h14m-6-6 6 6-6 6\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg></span></div><div class=\"lp-phone-later\"><b>Later today</b><span>View route →</span></div><div class=\"lp-later-row\"><span>11:00</span><b>Mr Bell</b><i>›</i></div><div class=\"lp-later-row\"><span>13:00</span><b>Mr Aziz</b><i>›</i></div></div><div class=\"lp-phone-nav\"><span class=\"lp-phone-active\">◷<small>Today</small></span><span>↗<small>Route</small></span><span>♧<small>Alerts</small></span><span>○<small>Me</small></span></div></div><div class=\"lp-field-note\"><span class=\"lp-on-time\">● Connected to the office</span><h3>Your next visit,<br>ready to go.</h3><p>Your route, next visit and customer details, together.</p></div>"};

const callButtons=[...document.querySelectorAll('.lp-call-options button')];
callButtons.forEach((button,index)=>button.addEventListener('click',()=>{
 callButtons.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
 const example=examples[index];
 const paragraphs=document.querySelectorAll('.lp-call-dialogue>p');
 paragraphs.forEach((p,i)=>{const label=p.querySelector('span');p.replaceChildren(label,document.createTextNode(example[i]));});
 const result=document.querySelector('.lp-call-result');
 result.querySelector('b').textContent=example[2];result.querySelector('p').textContent=example[3];result.querySelector('small').textContent=example[4];
}));
const previewButtons=[...document.querySelectorAll('.lp-preview-selector button')];
previewButtons.forEach((button,index)=>button.addEventListener('click',()=>{
 previewButtons.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
 const stage=document.querySelector('.lp-preview-stage');
 stage.classList.toggle('lp-preview-optician',index===1);
 stage.innerHTML=previews[index===1?'optician':'office'];
}));
const video=document.querySelector('video');
const playButton=document.querySelector('.lp-film-bar button');
const chapterButtons=[...document.querySelectorAll('.lp-film-chapters button')];
function updatePlayer(){
 playButton.replaceChildren(document.createTextNode(video.paused?'Play walkthrough ':'Pause walkthrough '));
 const icon=document.createElement('span');icon.setAttribute('aria-hidden','true');icon.textContent=video.paused?'▷':'Ⅱ';playButton.append(icon);
 const chapter=Math.min(3,Math.floor(video.currentTime/6));
 chapterButtons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===chapter)));
}
async function play(){try{await video.play();}catch{showVideoError();}}
function showVideoError(){
 if(document.querySelector('.lp-film-error'))return;
 const note=document.createElement('p');note.className='lp-film-error';note.setAttribute('role','status');
 note.append('Use the player controls or ');const link=document.createElement('a');link.href='media/visyt-workflow.mp4';link.textContent='open the video directly';note.append(link,'.');
 document.querySelector('.lp-film-player').after(note);
}
playButton.addEventListener('click',()=>{if(video.paused){if(video.ended)video.currentTime=0;void play();}else video.pause();});
chapterButtons.forEach((button,index)=>button.addEventListener('click',()=>{video.currentTime=index*6;void play();updatePlayer();}));
['play','pause','ended','timeupdate'].forEach(event=>video.addEventListener(event,updatePlayer));
video.addEventListener('error',showVideoError);
document.querySelectorAll('.lp-mobile-nav a').forEach(link=>link.addEventListener('click',()=>document.querySelector('.lp-mobile-nav').removeAttribute('open')));
const navigationLinks=[...document.querySelectorAll('.lp-desktop-nav a,.lp-mobile-nav nav a')];
function highlightSection(id){navigationLinks.forEach(link=>{if(link.getAttribute('href')==='#'+id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
navigationLinks.forEach(link=>link.addEventListener('click',()=>highlightSection(link.hash.slice(1))));
const navigationObserver=new IntersectionObserver(entries=>{
 const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
 if(visible[0])highlightSection(visible[0].target.id);
},{rootMargin:'-15% 0px -60% 0px'});
['ai-assistant','features','how-it-works','teams','about','contact'].forEach(id=>navigationObserver.observe(document.getElementById(id)));
window.addEventListener('scroll',()=>{if(window.scrollY<200)highlightSection('')},{passive:true});

// Contact form: sends name, email and message to the Visyt inbox via FormSubmit.
const contactForm=document.querySelector('.lp-contact-form');
if(contactForm){
 const status=contactForm.querySelector('.lp-form-status');
 const submit=contactForm.querySelector('button[type=submit]');
 const endpoint=contactForm.action.replace('formsubmit.co/','formsubmit.co/ajax/');
 const setStatus=(type,html)=>{status.className='lp-form-status'+(type?' is-'+type:'');status.innerHTML=html;};
 contactForm.addEventListener('submit',async event=>{
  const fields=[...contactForm.querySelectorAll('input[required],textarea[required]')];
  let firstInvalid=null;
  fields.forEach(field=>{field.value=field.value.trim();const bad=!field.checkValidity();field.setAttribute('aria-invalid',String(bad));if(bad&&!firstInvalid)firstInvalid=field;});
  if(firstInvalid){event.preventDefault();setStatus('error','Please add your name, a valid email address and a message.');firstInvalid.focus();return;}
  // Opened straight from disk: let the browser post the form normally.
  if(location.protocol==='file:')return;
  event.preventDefault();
  const data=Object.fromEntries(new FormData(contactForm));
  if(data._honey){contactForm.reset();setStatus('ok','Thank you. Your message has been sent.');return;}
  delete data._next;
  submit.disabled=true;setStatus('','');status.textContent='Sending…';
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
   const result=await response.json().catch(()=>({}));
   if(!response.ok||String(result.success)==='false')throw new Error(result.message||'Request failed');
   contactForm.reset();fields.forEach(field=>field.removeAttribute('aria-invalid'));
   setStatus('ok','Thank you. Your message has been sent and we’ll be in touch soon.');
  }catch(error){
   setStatus('error','Sorry, your message could not be sent just now. Please try again, or email <a href="mailto:info@visyt.ai">info@visyt.ai</a>.');
  }finally{submit.disabled=false;}
 });
 contactForm.querySelectorAll('input,textarea').forEach(field=>field.addEventListener('input',()=>field.removeAttribute('aria-invalid')));
}
