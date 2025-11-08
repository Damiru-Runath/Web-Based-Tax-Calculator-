document.getElementById("btn1").onclick=function(){
    v1=document.getElementById("v").value ;
    v1=parseFloat(v1);

    vat1=v1*0.25;
    vat2=v1*0.15;
    sscl=vat1+vat2;


    
        
    document.getElementById("c").textContent=`${sscl}`;


}