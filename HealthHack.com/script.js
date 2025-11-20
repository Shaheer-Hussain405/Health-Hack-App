const container1 = document.querySelector(".sub-container1")
const container2 = document.querySelector(".sub-container2")
const signupBtn = document.getElementById('signupbtn')
const injection = document.getElementById('port-insert')

// ---------------------
// Container Loading time 
// ---------------------
setTimeout(() => {
document.querySelector(".container11").style.scale="1";
document.querySelector(".overlay").style.display = "block";
document.body.style.overflowY="hidden";
}, 4000);

// ---------------------
// positioning side sub-containers 
// ---------------------
let signposition = false;
let loginposition = true;


function sideChnageSignup(){
  container1.classList.add('signup-move-p');
  container2.classList.add('signup-move-n');
  signposition= true;
  loginposition= false;
  setTimeout(()=>{
    injection.innerHTML='Sign Up';
    signupBtn.classList.add("none")
    document.getElementById('signupbtn2').classList.add('block')
    document.getElementById('loginbtn').classList.add('none')
    document.getElementById('loginbtn2').classList.add('block')
    document.getElementById('cnn21').innerHTML="If you have an account, Login Now !";
  },200)
}
function sideChangeLogin(){
  container1.classList.remove('signup-move-p');
  container2.classList.remove('signup-move-n');
  signposition= false;
  loginposition= true;
  setTimeout(()=>{
    injection.innerHTML='Login';
    signupBtn.classList.remove("none")
    document.getElementById('signupbtn2').classList.remove('block')
    document.getElementById('loginbtn').classList.remove('none')
    document.getElementById('loginbtn2').classList.remove('block')
    document.getElementById('cnn21').innerHTML="If you don't have an account, Sign up Now !";

  },200)
}
signupBtn.addEventListener("click", sideChnageSignup);
document.getElementById('loginbtn2').addEventListener("click", sideChangeLogin)

// ---------------------
// Cancel Button Appearence & Closing System
// ---------------------

setTimeout(()=>{
  document.querySelector('.fa-xmark').style.scale='1';
  document.querySelector('.fa-xmark').style.visibility='visible';
},6000)

function closingBtn(){
document.body.style.overflowY="scroll";
document.querySelector(".container11").style.scale="0";
document.querySelector(".overlay").style.display = "none";

}
document.querySelector('.fa-xmark').addEventListener("click", closingBtn);

// ---------------------
// input Detecton 
// ---------------------


const email= document.getElementById('email')
const password= document.getElementById('password')
const tooltipL = document.querySelector('.tooltip-guide')


function formExtraction(type){
  if (email.value.trim()==="") {
    tooltipL.style.scale="1";
    tooltipL.innerHTML="Please enter email address!";
    tooltipL.style.visibility='visible';
    setTimeout(()=>{
      tooltipL.style.scale="0";
    }, 2500);
  } else {
    if (password.value.trim()==="") {
      tooltipL.style.scale="1";
      tooltipL.innerHTML="Please enter password!";
      tooltipL.style.right="26%";
      tooltipL.style.visibility='visible';

      
      setTimeout(()=>{
       tooltipL.style.scale="0";
      }, 2500)
    } else {
      if (!email.value.trim().includes('@gmail.com')) {
        tooltipL.style.scale="1";
        tooltipL.innerHTML="Please enter valid email!";
        tooltipL.style.right="24%";
        tooltipL.style.visibility='visible';

        setTimeout(()=>{
          tooltipL.style.scale="0";
         }, 2500);
      } else {
        if (!/[*@#?!]/.test(password.value.trim()) && type === "signup") {
          tooltipL.style.scale="1";
          tooltipL.innerHTML="password must contain (@,#,*,?)";
          tooltipL.style.right="17%";
          tooltipL.style.visibility='visible';
  
          setTimeout(()=>{
            tooltipL.style.scale="0";
           }, 2500);
        }
         else if (password.value.trim().length < 8 && type === 'signup') {
          tooltipL.style.scale="1";
          tooltipL.innerHTML="Add at least 8 charachters!";
          tooltipL.style.right="24%";
          tooltipL.style.visibility='visible';
  
          setTimeout(()=>{
            tooltipL.style.scale="0";
           }, 2500);
        } 
        else{
        if (type === "login"){

            setTimeout(()=>{
              alert("Login Succcessful..")
              document.querySelector(".overlay").style.display = "none";
              document.querySelector(".container11").style.scale="0";
            }, 1000);
            if (loginposition === true || signposition === false ) {
              namepart= email.value.split("@")[0];
              namePart = namepart.replace(/[^a-zA-Z]/g, '');
              const userlabel =  document.getElementById("uniform-profile");
              userlabel.innerHTML=namePart;
              document.querySelector(".container11").classList.add('scale-0');
              document.querySelector(".overlay").classList.add('scale-0');
              document.body.style.overflowY="scroll";
              document.querySelector('.fa-check').classList.remove('none')
              document.querySelector('.fa-user').classList.remove('none')
                } 
          } else  {
            setTimeout(()=>{
              alert("Account Created..")
              document.querySelector(".overlay").style.display = "none";
              document.querySelector(".container11").style.scale="0";
            }, 1000);
            namepart= email.value.split("@")[0];
            namePart = namepart.replace(/[^a-zA-Z]/g, '');
            const userlabel =  document.getElementById("uniform-profile");
            userlabel.innerHTML=namePart;
            document.body.style.overflowY="scroll";
            document.querySelector(".container11").classList.add('scale-0');
            document.querySelector(".overlay").classList.add('scale-0');
            document.querySelector('.fa-check').classList.remove('none')
            document.querySelector('.fa-user').classList.remove('none')
        }
      }
        }

  }
}
}

document.getElementById("loginbtn").addEventListener("click", ()=> formExtraction("login"));
document.getElementById("signupbtn2").addEventListener("click", ()=> formExtraction("signup"));

// ---------------------
// ------- pasword previewer ------
// ---------------------


function eyeDisplayPrediction(){
  if (password.value.trim() ==="") {
  document.querySelector(".fa-eye").classList.add('scale-0');
  } else {
  document.querySelector(".fa-eye").classList.remove('scale-0');
  }
}

function eyeDetection(){
  password.type='text';
  document.querySelector(".fa-eye").classList.add('scale-0');
  document.querySelector(".fa-eye-slash").classList.add('scale-1');
}
function eyedetectionClosed(){
  password.type='password';
  document.querySelector(".fa-eye").classList.remove('scale-0');
  document.querySelector(".fa-eye-slash").classList.remove('scale-1');
}
password.addEventListener("input" , eyeDisplayPrediction);
document.querySelector(".fa-eye").addEventListener("click", eyeDetection);
document.querySelector(".fa-eye-slash").addEventListener("click", eyedetectionClosed);

// --------------------------------------
// login UI/UX button & profile name data access
// --------------------------------------

function userLoginSignup(){
document.querySelector(".container11").style.scale="1";
document.querySelector(".overlay").style.display = "block";
document.querySelector('.fa-xmark').style.scale='1';
document.querySelector('.fa-xmark').style.visibility='visible';
document.body.style.overflowY="hidden";
}
document.getElementById('login-redirect').addEventListener("click", userLoginSignup);




// ----------------------------------------------------------
// Mobile login portal 
// ----------------------------------------------------------

const signupLabelmb = document.getElementById('cnn299');
const loginLabelmb = document.getElementById('cnn399');
let getClickinfo = false;


function signupmb(){
  injection.innerHTML='Sign Up';
  document.getElementById('signupbtn2').classList.add('block')
  document.getElementById('loginbtn').classList.add('none')
  loginLabelmb.innerHTML='login';
  signupLabelmb.innerHTML='';
  document.getElementById('cnn-neglect').innerHTML="";
  getClickinfo = true;
}
function loginmb(){
  injection.innerHTML='Login';
  document.getElementById('signupbtn2').classList.remove('block')
  document.getElementById('loginbtn').classList.remove('none')
  loginLabelmb.innerHTML='';
  signupLabelmb.innerHTML='Sign up';
  document.getElementById('cnn-neglect').innerHTML="don't";
  getClickinfo = false;
}
signupLabelmb.addEventListener("click", signupmb);
loginLabelmb.addEventListener("click", loginmb);


// _________________________
// screen adjustable Login access 
// -------------------------

function width(){
  if (window.innerWidth >= 576 ) {
    if (loginposition === true ) {
      injection.innerHTML='Login';
      document.getElementById('signupbtn2').classList.remove('block')
      document.getElementById('loginbtn').classList.remove('none')  
    } else if(signposition === true){
  container2.classList.add('signup-move-n');    
    }
    else if (signposition === true && window.innerWidth <= 576) {
      container2.classList.remove('signup-move-n');
      if (getClickinfo === true || loginposition === true) {
        injection.innerHTML='Sign Up';
        document.getElementById('signupbtn2').classList.add('block')
        document.getElementById('loginbtn').classList.add('none')
      } else {
        injection.innerHTML='Login';
        document.getElementById('signupbtn2').classList.remove('block')
        document.getElementById('loginbtn').classList.remove('none')  
      }
      }
    else if(getClickinfo === true) {
      injection.innerHTML='Sign Up';
      document.getElementById('signupbtn2').classList.add('block')
      document.getElementById('loginbtn').classList.add('none')
    }
    
  } 
}

window.addEventListener('resize', width);
window.addEventListener('load',width);