const buttonEl = document.getElementById("roll-button")

const diceEl = document.getElementById("dice")

const rollhistoryEl = document.getElementById("roll-history")

let historylist = []
buttonEl.addEventListener("click", () =>{
    diceEl.classList.add("roll-animation")
    setTimeout(() => {
    diceEl.classList.remove("roll-animation")
    }, 1000);
    rolldice()
})

function updaterollhistory(){
    rollhistoryEl.innerHTML=""
    for(let i=0;i<historylist.length;i++){
        const listitem = document.createElement("li")
        listitem.innerHTML = `Roll ${i+1} <span>${getdiceface(historylist[i])}</span>`
        rollhistoryEl.appendChild(listitem)
    }
}

function rolldice(){
    const rolltext = Math.floor(Math.random()*6)+1
    console.log(rolltext)
    const diceFace = getdiceface(rolltext)
    diceEl.innerHTML = diceFace
    historylist.push(rolltext)
    updaterollhistory()
}

function getdiceface(rolltext){
    if(rolltext == 1){
        return "&#9856;"
    }
    else if(rolltext == 2){
        return "&#9857;"
    }
    else if(rolltext == 3){
        return "&#9858;"
    }
    else if(rolltext == 4){
        return "&#9859;"
    }
    else if(rolltext == 5){
        return "&#9860;"
    }
    else if(rolltext == 6){
        return "&#9861;"
    }
}


