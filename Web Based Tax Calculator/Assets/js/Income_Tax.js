document.getElementById("btn1").onclick=function(){
    v1=document.getElementById("v").value ;
    v1=parseFloat(v1);


    if(v1<=1200000 ){
        
        document.getElementById("s").textContent=`${v1}`;
    }else if (v1<=1700000){
        let rate="6%";

        v2=v1*0.06;
        v3=v1-v2;

        document.getElementById("r").textContent=`${rate}`;
        document.getElementById("tax").textContent=`${v2}`;
        document.getElementById("s").textContent=`${v3}`;
    }else if (v1<= 2200000){
        let rate="12%";

        v2=v1*0.12;
        v3=v1-v2;

        document.getElementById("r").textContent=`${rate}`;
        document.getElementById("tax").textContent=`${v2}`;
        document.getElementById("s").textContent=`${v3}`;
    }else if (v1<=2700000){
        let rate="18%";

        v2=v1*0.06;
        v3=v1-v2;

        document.getElementById("r").textContent=`${rate}`;
        document.getElementById("tax").textContent=`${v2}`;
        document.getElementById("s").textContent=`${v3}`;
    }else if (v1<=3200000){
        let rate="24%";

        v2=v1*0.24;
        v3=v1-v2;

        document.getElementById("r").textContent=`${rate}`;
        document.getElementById("tax").textContent=`${v2}`;
        document.getElementById("s").textContent=`${v3}`;
    }else if (v1<=3700000){
        let rate="30%";

        v2=v1*0.3;
        v3=v1-v2;

        document.getElementById("r").textContent=`${rate}`;
        document.getElementById("tax").textContent=`${v2}`;
        document.getElementById("s").textContent=`${v3}`;
    }else {
        let rate="36%";

        v2=v1*0.36;
        v3=v1-v2;

        document.getElementById("r").textContent=`${rate}`;
        document.getElementById("tax").textContent=`${v2}`;
        document.getElementById("s").textContent=`${v3}`;
    }



}