document.getElementById("btn1").onclick=function(){

    a1=document.getElementById("a").value ;
    a1=parseFloat(a1);

    i1=document.getElementById("i").value ;
    i1=parseFloat(i1);

    n1=document.getElementById("n").value ;
    n1=parseFloat(n1);


    if (n1==3) {
      
        emi= (a1*1)/(1-(1/(1+i1)**n1))/(a1*i1);
        document.getElementById("y3").textContent=`${emi}`;

    } else if (n1==4){
        emi= (a1*1)/(1-(1/(1+i1)**n1))/(a1*i1);
        document.getElementById("y4").textContent=`${emi}`;
    }else if (n1==5){
        emi= (a1*1)/(1-(1/(1+i1)**n1))/(a1*i1);
        document.getElementById("y5").textContent=`${emi}`;
    }
    
   


    
        
    


}