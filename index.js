 const inputSlider=document.querySelector (".slider");
 const lengthDisplay=document.querySelector(".lengthvalue");
 const passwordDisplay=document.querySelector(".display");
 const copyBtn=document.querySelector(".copybtn");
 const copymsg=document.querySelector("[data-copyMsg");
 const uppercaseCheck=document.querySelector("#uppercase");
 const lowercaseCheck=document.querySelector("#lowercase");
 const numberCheck=document.querySelector("#numbers");
 const symbolCheck=document.querySelector("#symbols");
const indicator=document.querySelector(".indicator");
const passwordBtn=document.querySelector(".passwordbtn");
const lengthvalue=document.querySelector(".lengthvalue");
const allcheckbox=document.querySelectorAll("input[type=checkbox]");


let password="";
let passwordLength=10;
let checkCount=0;
handleSlider();
setIndicator("#ccc");

 
//set passwordlength
function handleSlider(){
    inputSlider.value=passwordLength;
    lengthDisplay.innerText=passwordLength;
    const min=inputSlider.min;
    const max=inputSlider.max;
   inputSlider.style.backgroundSize=((passwordLength-min)*100/(max-min))+"% 100%"
};
function setIndicator(color){
    indicator.style.backgroundColor=color;
    indicator.style.boxShadow= `0px 0px 12px 1px ${color}`;

};
function getRndInteger(min,max){
    return Math.floor(Math.random()*(max-min))+min;
};
function getRandomNum(){
    return getRndInteger(0,9);

};
function generateLowercase(){
    return String.fromCharCode( getRndInteger(97,123));
};
function getUppercase(){
    return String.fromCharCode(getRndInteger(65,91));
};
function getSymbol(){
    const symbols="!@#$%^&*()_+[]{}|;:,.<>?/`~-=\\";
    const randomIdx=Math.floor(Math.random()*symbols.length);
    return symbols[randomIdx];
    
};
function calcStrength(){
    let hasUpper=false;
    let hasLower=false;
    let hasNumbers=false;
    let hasSymbols=false;
    if(uppercaseCheck.checked) hasUpper=true;
    if(lowercaseCheck.checked) hasLower=true;
    if(numberCheck.checked) hasNumbers=true;
    if(symbolCheck.checked) hasSymbols=true;
    
    if(hasUpper && hasLower && (hasNumbers||hasSymbols) && passwordLength>=8){
        setIndicator("#0f0"); // strong
    }else if((hasUpper||hasLower)&&(hasNumbers||hasSymbols)&& passwordLength>=6){
        setIndicator("#ff0");// medium
    }else{
        setIndicator("#f00");//weak
    }


}
async function copyContent(){
    try{
   await navigator.clipboard.writeText(passwordDisplay.value);
   copymsg.innerText= "copied"; 
    }
    catch(e){
        copymsg.innerText="failed";
     }
     copymsg.classList.add("active");
    setTimeout(() => {
        copymsg.classList.remove("active");
    },2000);

    
};
//shuffel pass function
function shufflePassword(array){
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        const temp=array[i];
        array[i]=array[j];
        array[j]=temp;
    }
    let str="";
    array.forEach((el)=>(str+=el));
    return str;
}

 //event listener
 inputSlider.addEventListener("input",()=>{
    passwordLength=inputSlider.value;
    handleSlider();

 });

 copyBtn.addEventListener("click",()=>{
    if(passwordDisplay.value)
        copyContent();
    

 })
 function handleCheckBoxChange(){
    checkCount=0; 
    allcheckbox.forEach((checkbox)=>{
        if(checkbox.checked)
            checkCount++;
    });
    //special condition
    if(passwordLength<checkCount){
        passwordLength=checkCount;
    
    handleSlider();
    }
 };
 //for each loop
 allcheckbox.forEach((checkbox)=>{
    checkbox.addEventListener("change",handleCheckBoxChange);

 });
 passwordBtn.addEventListener("click",()=>{
    if(checkCount<=0)
        return;
    if(checkCount>passwordLength){
        passwordLength=checkCount;
        handleSlider();
    }
    console.log("starting the journey:");
    password="";
    let funcArr=[];
    if(uppercaseCheck.checked)
        funcArr.push(getUppercase);
    
    if(lowercaseCheck.checked)
        funcArr.push(generateLowercase);
    
    if(numberCheck.checked)
        funcArr.push(getRandomNum);
    
    if(symbolCheck.checked)
        funcArr.push(getSymbol);
    //compulsory addition
    for(let i=0;i<funcArr.length;i++){
        password+=funcArr[i]();
    }
    console.log("compulsory addition done");
    //remaining addition
    for(let i=0;i<passwordLength-funcArr.length;i++){
        let randIdx=getRndInteger(0,funcArr.length);
         console.log("randIdx" + randIdx);
        password+=funcArr[randIdx]();
    }
    console.log("remaining addition done:");
    //shuffle the password
    password=shufflePassword(Array.from (password));
    console.log("shuffling done:");

    //show in UI
    passwordDisplay.value=password;
    console.log("UI addition done:");
    //calcuLate strength
    calcStrength();


    

 });

 


