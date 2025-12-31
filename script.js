
setInterval(()=>{
    let time = new Date();

    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();

    document.getElementById("hours").innerText=h<10?"0"+h:h;
    document.getElementById("minutes").innerText=m<10?"0"+m:m;
    document.getElementById("seconds").innerText=s<10?"0"+s:s;
},1000)