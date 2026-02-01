const students = [
  { name: "Amina", marks: [78, 82, 91, 66] },
  { name: "Brian", marks: [55, 49, 61, 58] },
  { name: "Cynthia", marks: [88, 90, 84, 92] },
  { name: "David", marks: [40, 35, 52, 47] },
  { name: "Elsa", marks: [70, 73, 68, 75] }
];


function average(marks){
  let total = 0;
  for (let mks = 0; mks < marks.length; mks++){
    total += marks[mks];
  }
  let average = total/marks.length;
  return average;
}
// console.log(average(students[3].marks));

function GradeAssignment(average){
  if(average >= 80){
    return "A";
  } else if(average >= 70){
    return "B"
  } else if(average >= 60){
    return "C"
  } else if(average >= 50){
    return "D"
  } else{
    return "E"
  }
}
// console.log(`student ${students[0]}, grade: ${GradeAssignment((students[0].marks))}`);

// function Status

// status
// report

