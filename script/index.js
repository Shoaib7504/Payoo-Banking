// login button functionality
document.getElementById('loginbtn').
addEventListener('click', (e)=>{
    e.preventDefault()
   const mobileNumber=1234567890
   const PinNumber=1234
   const mobileNumberValue=document.getElementById('mobile-Number').value
   const mobileNumberValueConverted=parseInt(mobileNumberValue)
   const PinNumberValue=document.getElementById('pin-Number').value
   const PinNumberValueCOnverted=parseInt(PinNumberValue)
 //    console.log(mobileNumberValueConverted,PinNumberValueCOnverted);

   if (mobileNumberValueConverted===mobileNumber && PinNumberValueCOnverted===PinNumber) {
   window.location.href="./main.html"
    
   }
   else{
   alert('Invalid Credentials')
   }
   
    
})
