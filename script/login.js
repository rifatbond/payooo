document.getElementById('login-btn').addEventListener("click",function(){
    const mobile_number=document.getElementById('input-number');
    const user_number=mobile_number.value ;
    console.log(user_number);
    const Pin_number=document.getElementById('input-pin');
    const user_pin=Pin_number.value ;
    console.log(user_pin);
    //login successful check
    if(user_number=='01956197880' && user_pin=='3126')
    {
        alert("login successfull");
        window.location.assign('/homepage.html')
    }
    else
    {
        alert("login failed");
        return;
    }

})