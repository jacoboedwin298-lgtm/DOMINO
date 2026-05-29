const jugadorDiv = document.getElementById("jugador");
const mesaDiv = document.getElementById("mesa");

let fichasJugador=[], cpu1=[], cpu2=[], cpu3=[], pozo=[], mesa=[];

function generarFichas(){
    let fichas=[];
    for(let i=0;i<=6;i++){
        for(let j=i;j<=6;j++){
            fichas.push([i,j]);
        }
    }
    return fichas.sort(()=>Math.random()-0.5);
}

function iniciarPartida(){
    document.getElementById("menu").classList.add("oculto");

    let fichas=generarFichas();

    fichasJugador=fichas.splice(0,7);
    cpu1=fichas.splice(0,7);
    cpu2=fichas.splice(0,7);
    cpu3=fichas.splice(0,7);
    pozo=fichas;
    mesa=[];

    renderTodo();
}

function crearPuntos(num){
    let mitad=document.createElement("div");
    mitad.className="mitad";

    for(let i=0;i<num;i++){
        let p=document.createElement("div");
        p.className="punto";
        mitad.appendChild(p);
    }
    return mitad;
}

function crearFicha(ficha,vertical=false){
    let div=document.createElement("div");
    div.className="ficha";
    if(vertical) div.classList.add("vertical");

    div.appendChild(crearPuntos(ficha[0]));
    div.appendChild(crearPuntos(ficha[1]));

    return div;
}

function renderJugador(){
    jugadorDiv.innerHTML="";
    fichasJugador.forEach((f,i)=>{
        let ficha=crearFicha(f);
        ficha.onclick=()=>jugarFicha(i);
        jugadorDiv.appendChild(ficha);
    });
}

function renderMesa(){
    mesaDiv.innerHTML="";
    mesa.forEach((f,i)=>{
        mesaDiv.appendChild(crearFicha(f,i===0));
    });
}

function renderCPUs(){
    renderCPU(".top",cpu1,false);
    renderCPU(".left",cpu2,true);
    renderCPU(".right",cpu3,true);
}

function renderCPU(clase,cpu,vertical){
    let cpuDiv=document.querySelector(clase);

    cpuDiv.querySelectorAll(".cpu-fichas").forEach(e=>e.remove());

    let cont=document.createElement("div");
    cont.className="cpu-fichas";

    if(vertical) cont.classList.add("cpu-vertical");

    cpu.forEach(()=>{
        let tile=document.createElement("div");
        tile.className="cpu-tile";
        cont.appendChild(tile);
    });

    cpuDiv.appendChild(cont);
}

function jugarFicha(i){
    mesa.push(fichasJugador.splice(i,1)[0]);
    renderTodo();
    turnoCPU();
}

function turnoCPU(){
    setTimeout(()=>{
        if(cpu1.length) mesa.push(cpu1.shift());
        renderTodo();

        setTimeout(()=>{
            if(cpu2.length) mesa.push(cpu2.shift());
            renderTodo();

            setTimeout(()=>{
                if(cpu3.length) mesa.push(cpu3.shift());
                renderTodo();
            },700);

        },700);

    },700);
}

function robarFicha(){
    if(pozo.length){
        fichasJugador.push(pozo.pop());
        renderJugador();
    }
}

function pasarTurno(){
    turnoCPU();
}

function renderTodo(){
    renderJugador();
    renderMesa();
    renderCPUs();
}

function mostrarReglas(){
    document.getElementById("reglas").classList.remove("oculto");
}

function cerrarReglas(){
    document.getElementById("reglas").classList.add("oculto");
}