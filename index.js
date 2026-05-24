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
window.addEventListener('scroll',reveal1);
function reveal1(){
   var reveals1 = document.querySelectorAll('.reveal1');
   for(var j=0 ; j< reveals1.length ; j++){
      var windowheight1 = window.innerHeight;
      var revealtop1 = reveals1[j].getBoundingClientRect().top;
      var revealpoint1 = 150;

      if(revealtop1 < windowheight1- revealpoint1){
         reveals1[j].classList.add('active');
      }else{
         reveals1[j].classList.remove('active');
      }
   }
}
