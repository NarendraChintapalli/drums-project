// function clicked(){
//   alert('i got clicked');
// }

// let w= document.getElementById('wdrum')
// w.addEventListener('click',clicked);

// let n_drums=document.querySelectorAll('.drum').length;
// for(let i=0;i<n_drums;i++){
//   let button_name = document.querySelectorAll('.drum')[i].textContent;
//   document.querySelectorAll('.drum')[i].addEventListener('click',()=>{
//     alert(button_name + ' button got clicked');
//   })
  
// }

function makeSound(key_value){
  switch (key_value){
    case "w":
      let w_sound=new Audio('sounds/tom-1.mp3');
      w_sound.play();
      break;

    case "a":
      let a_sound=new Audio('sounds/tom-2.mp3');
      a_sound.play();
      break;

    case "s":
      let s_sound=new Audio('sounds/tom-3.mp3');
      s_sound.play();
      break;

    case "d":
      let d_sound=new Audio('sounds/tom-4.mp3');
      d_sound.play();
      break;

    case "j":
      let j_sound=new Audio('sounds/snare.mp3');
      j_sound.play();
      break;

    case "k":
      let k_sound=new Audio('sounds/crash.mp3');
      k_sound.play();
      break;

    case "l":
      let l_sound=new Audio('sounds/kick-bass.mp3');
      l_sound.play();
      break;

    default : console.log(key_value);    

  }
}
//detecting button press
let n_drums=document.querySelectorAll(".drum").length;
for(let i=0;i<n_drums;i++){
  document.querySelectorAll(".drum")[i].addEventListener('click',function(){
    let drum=this.innerHTML;
    makeSound(drum);

    animation(drum);
  })
}

//playing music with keyboard press
document.addEventListener('keypress',function(event){
  let character=event.key;
 // console.log(character);
  makeSound(character);

  animation(character);
})

//adding animation
function animation(keypressed){
  let key=document.querySelector('.'+keypressed);
  key.classList.add('pressed');
 

    setTimeout(function(){
      key.classList.remove('pressed'),200 //set time out is used make this action after some time
    })

}
