AOS.init({
    once: true,
    duration: 2000,
    disable: function () {
      return window.innerWidth < 768; // disable if screen < 768px
    }
  });

setTimeout(()=>{
    document.getElementById('hero-imgBlock').classList.add('translate-scripting')
}, 1700);

// bmi calculation

const feet= document.getElementById('feet');
const inch = document.getElementById('inch');
const weight = document.getElementById('get-weight')
const getOutput = document.getElementById('bmi-output');
const reportStat = document.getElementById('report-stat')

// feet to meter -------------------1

let meter = "";
let obtainheight= "";

function convertor(){
    let feetValue= parseFloat(feet.value);
    let inchValue= parseFloat(inch.value);
    feetToInch = (feetValue * 12);
    obtainFeet = (feetToInch + inchValue);
    obtainheight = parseFloat(obtainFeet / 12).toFixed(1);
    meter = (obtainFeet * 0.0254);
    console.log(meter)
}
feet.addEventListener("change", convertor);
inch.addEventListener("change", convertor);

// bmi result formula----------------2

let weightValue="";
let rounded = "";

function bmiFormula(){
    weightValue = weight.value
    bmiOutput = (weight.value / (meter*meter));
    rounded = parseFloat(bmiOutput.toFixed(4));
}
weight.addEventListener('input', bmiFormula);

// get result 

function get(){
    if (weight.value === '' || feet.value === "" || inch.value === "") {
        alert("please fill the blanks...")
    } else {
        document.getElementById('report').innerHTML= `Your BMI is ${rounded}`
        document.getElementById('height').innerHTML= `Your height = ${obtainheight}`
        document.getElementById('kgMass').innerHTML= `Your weight = ${weightValue}(kg)`
        weight.value= "";
        feet.value="";
        inch.value="";
        if (rounded < 18.5) {
            reportStat.innerHTML='Your body weight is lower than the healthy range. This may lead to weakness, low immunity, or nutritional deficiency.';
        } else {
            if (rounded < 24.5) {
                reportStat.innerHTML="You have a healthy body weight for your height. Keep it up with balanced eating and regular activity! ✅";
            } else if (rounded < 29.4) {
                reportStat.innerHTML="You’re slightly above the healthy weight range. Try adjusting your diet and increasing physical activity.";
            } else if (rounded < 34.4) {
                reportStat.innerHTML='You’re slightly above the healthy weight range. Try adjusting your diet and increasing physical activity.';
            } else {
                reportStat.innerHTML='You fall in the severely obese range. Professional guidance and lifestyle changes are highly recommended.';
            }
        }
    }
}
getOutput.addEventListener("click", get);

function bmiExtention(){
    document.querySelector('.bmi-extention').classList.add("block");
    document.getElementById("Bmi-Calculator").scrollIntoView({
        behavior:'smooth'
    })
}
document.getElementById('bmi-nav').addEventListener('click', bmiExtention);
document.getElementById('card1').addEventListener("click",bmiExtention);

// Get to offering Section 

function redirectGetStarted(){
    document.getElementById('What-We-Offer').scrollIntoView({
        behavior:"smooth"
    })
}
document.getElementById('starting-operation').addEventListener("click", redirectGetStarted);
