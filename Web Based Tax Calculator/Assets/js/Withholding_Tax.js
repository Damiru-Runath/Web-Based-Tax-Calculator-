


document.getElementById("getV").onclick=function(){
    tax=document.getElementById("enterAmount").value;
    tax = parseFloat(tax);
    if(tax>=100000){
       
        tax1=tax *0.1;
        tax2=tax+tax1;
        document.getElementById("greetTax").textContent=`${tax2}`
    }else{
        document.getElementById("greetTax").textContent=`${tax}`
    }
    
}