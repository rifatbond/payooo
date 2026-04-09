document.getElementById("cashout-btn").addEventListener("click",function(){
    //1 get the agent number and validate
    const CashoutNumberInput= document.getElementById("agent-number");
    const cashoutNumber=CashoutNumberInput.value;
    if(cashoutNumber.length!==11)
    {
       alert("invalid number");
       return;
       
    }
    console.log(cashoutNumber);
    //2 get the amount and validate
    const CashoutAmountInput=document.getElementById("cashout-Amount");
    const cashoutAmount=CashoutAmountInput.value;
    console.log(cashoutAmount);
    //3 get the amount
   const balanceElement= document.getElementById("balance");
   const balanceAmount=balanceElement.innerText;
   //4 calculate new balance
   const newBalance=Number(balanceAmount)-Number(cashoutAmount);
   if(newBalance<0)
   {
      alert("invalid balance");
      return;
   }
   
   
   //5 get the pin and varify
   const cashoutPinInput=document.getElementById("cashout-pin");
   const pin=cashoutPinInput.value;
   if(pin==="3126")
   {
    alert("cashout succesfull");
    console.log("new balance",newBalance);
    balanceElement.innerText=newBalance;
    

   }
   else
   {
    alert("invalid pin");
    return;
   }
   



})