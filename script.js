const prevCgpa = document.getElementById("prevCgpa");
const prevCredits = document.getElementById("prevCredits");
const calculateBtn = document.getElementById("calculate");
const addSubjectBtn = document.getElementById("addSubject");
const subjectTable = document.getElementById("subjectTable");

addSubjectBtn.addEventListener("click", function(){
    const row = document.createElement("tr");
    const gradeCell = document.createElement("td");
    const creditCell = document.createElement("td");
    const select = document.createElement("select");
    const input = document.createElement("input");
    select.className="grade";
    input.className="credit";
    input.type="number";
    const gradePoints=['O','A+','A','B+','B','C'];
    let points=10;
    for(let i=0;i<6;i++){
        const option=document.createElement('option');
        option.value=points;
        option.textContent=gradePoints[i];
        points=points-1;
        select.add(option);
    }
    gradeCell.appendChild(select);
    creditCell.appendChild(input);
    row.appendChild(gradeCell);
    row.appendChild(creditCell);
    subjectTable.appendChild(row);
});

calculateBtn.addEventListener("click",function() {
    var prevGrades=Number(prevCgpa.value)*Number(prevCredits.value);
    var currCredits=0;
    var currGrades=0;
    const grades=document.querySelectorAll(".grade");
    const credits=document.querySelectorAll(".credit");
    for(let i=0;i<grades.length;i++){
        currGrades+=(Number(grades[i].value)*Number(credits[i].value));
        currCredits+=Number(credits[i].value);
    }
    var totalG=prevGrades+currGrades;
    var totalC=Number(prevCredits.value)+currCredits;
    let sgpa=currGrades/currCredits;
    if(Number(prevCredits.value)==0){
        document.getElementById("sgpa").textContent= sgpa.toFixed(2);
        document.getElementById("cgpa").textContent=sgpa.toFixed(2) ;
    }else{
        let cgpa=totalG/totalC;
        document.getElementById("sgpa").textContent= sgpa.toFixed(2);
        document.getElementById("cgpa").textContent=cgpa.toFixed(2) ;
        if(cgpa>9){
            document.getElementById("affirms").textContent= "Jeichita Maara😌💅🏻💋";
        }else if(cgpa>8){
            document.getElementById("affirms").textContent= "Look at that!!Ate and left no crumbs📈💅🏻";
        }else{
            document.getElementById("affirms").textContent= "You did it gurrlll💅🏻💋";
        }
    }    
});