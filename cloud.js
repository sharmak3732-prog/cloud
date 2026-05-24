let text = document.getElementById('text');

window.addEventListener('scroll' , () => {
   let value = window.scrollY;
   text.style.marginTop = value * 2.5 + 'px';
});

const paragraphs = document.querySelectorAll(".sec-para");

document.addEventListener("scroll", function(){
   paragraphs.forEach((paragraphs) => {
      if(IsInView(paragraphs)){
         paragraphs.classList.add("sec-para--visible");
      }
   });
});

function IsInView(element){
   const rect = element.getBoundingClientRect();
   return (
      rect.bottom > 0 && rect.top < (window.innerHeight - 150 || 
      document.documentElement.clientHeight - 150)
   );
}
window.addEventListener('scroll',reveal);

function reveal(){
   var reveals = document.querySelectorAll('.reveal');
   for(var i=0 ; i< reveals.length ; i++){
      var windowheight = window.innerHeight;
      var revealtop = reveals[i].getBoundingClientRect().top;
      var revealpoint = 150;

      if(revealtop < windowheight- revealpoint){
         reveals[i].classList.add('active');
      }else{
         reveals[i].classList.remove('active');
      }
   }
}