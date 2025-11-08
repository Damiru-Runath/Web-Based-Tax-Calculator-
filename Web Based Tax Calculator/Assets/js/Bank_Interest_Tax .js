document.getElementById("getV").onclick=function(){
    tax=document.getElementById("enterAmount").value;
    tax = parseFloat(tax);
       
        tax1=tax *0.05;
        tax2=tax+tax1;
        document.getElementById("greetTax").textContent=`${tax2}`
    
    
}