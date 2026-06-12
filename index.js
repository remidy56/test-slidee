const button = document.getElementById('myButton')
const box = document.getElementById('boxx')
button.addEventListener('click' , doSomeThing)
function doSomeThing(){
   box.animate([
      {
         transform: 'translateX(0)'
      },
      {
         transform: 'translateX(100vw)'
      }
   ], {
      duration: 5000, fill: "forwards",
   })
   button.disabled = true;
   
   

   setTimeout(() => {
    
    button.disabled = false;
    
   }
,5000)


}