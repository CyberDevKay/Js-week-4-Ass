function generateTable(){
    let input1 = document.getElementById("input1").value;
    let input2 = document.getElementById("input2").value;
    let displayTable = document.getElementById("displayTable");
    
    if(input1 < input2){

        for(let  index = input1; index <= input2; index++){
            const div = document.createElement("div");
            console.log(div);
            
            for(let j = 1; j <= 12; j++){
                div.innerHTML += `${index} x ${j} = ${index * j} <br>`;
            }
            displayTable.appendChild(div);
        }
    }
    else{
        alert("Error!😮☹🙁😨");
    }





};


