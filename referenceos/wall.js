if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('is-pending');
      observer.unobserve(target);
    }
  }, { threshold: 0.13 });
  for (const panel of document.querySelectorAll('[data-reveal]')) {
    if (panel.getBoundingClientRect().top > window.innerHeight) panel.classList.add('is-pending');
    observer.observe(panel);
  }
}

 const form=document.getElementById('early-access-form');
 if(form)form.addEventListener('submit',async event=>{
  event.preventDefault();if(!form.reportValidity())return;
  const button=form.querySelector('button'),status=document.getElementById('early-access-status');
  button.disabled=true;button.textContent='Joining…';status.textContent='';
  try{
   const response=await fetch('https://job-reference-wall.ajpicard928.chatgpt.site/api/early-access',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:form.elements.email.value,website:form.elements.website.value,consent:true})});
   const result=await response.json();if(!response.ok)throw new Error(result.error||'Please try again shortly.');
   form.reset();status.textContent='You’re on the list. We’ll be in touch when early access opens.';
  }catch(error){status.textContent=error.message||'Couldn’t save your signup. Please try again.';}
  finally{button.disabled=false;button.textContent='Sign up for early access';}
 });

