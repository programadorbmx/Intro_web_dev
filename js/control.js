var intervalo="activo";
var intervaloId = setInterval(cambiarFondo, 500);

document.getElementById('boton').onclick = function(){
    if(intervalo==="activo"){
        clearInterval(intervaloId);
        intervalo="inactivo";
    }
    if(intervalo==="inactivo"){
        intervaloId = setInterval(cambiarFondo, 500);
        intervalo="activo";
    }
    
}

var estado="reposo";
function cambiarFondo(){
    
    if(estado==="reposo"){
        document.getElementById('cuerpo').style.backgroundColor="orange";
        document.getElementById('cuerpo').style.transition="ease all 0.5s";
        estado="activo";
        console.log(estado);
    }else{
        document.getElementById('cuerpo').style.backgroundColor="black";
        estado="reposo";
        console.log(estado);
    }
}


