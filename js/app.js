(() => {
  const toast=document.getElementById("successToast");
  const closeToast=document.getElementById("closeToast");
  let toastTimer=null;

  function showToast(){
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer=window.setTimeout(()=>toast.classList.remove("show"),4500);
  }
  function submitNewsletter(formId,inputId,messageId){
    const form=document.getElementById(formId);
    const input=document.getElementById(inputId);
    const message=document.getElementById(messageId);
    form.addEventListener("submit",event=>{
      event.preventDefault();
      const email=input.value.trim();
      if(!email){
        message.textContent="Please enter your email address.";
        input.focus();
        return;
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        message.textContent="Please enter a valid email address.";
        input.focus();
        return;
      }
      message.textContent="";
      showToast();
      form.reset();
    });
    input.addEventListener("input",()=>{message.textContent="";});
  }
  submitNewsletter("basicForm","basicEmail","basicMessage");
  submitNewsletter("premiumForm","premiumEmail","premiumMessage");
  closeToast.addEventListener("click",()=>toast.classList.remove("show"));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape")toast.classList.remove("show");
  });
})();
