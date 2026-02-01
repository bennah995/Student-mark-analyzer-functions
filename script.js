const students = [
  { name: "Amina", marks: [78, 82, 91, 66] },
  { name: "Brian", marks: [55, 49, 61, 58] },
  { name: "Cynthia", marks: [88, 90, 84, 92] },
  { name: "David", marks: [40, 35, 52, 47] },
  { name: "Elsa", marks: [70, 73, 68, 75] }
];

// funtion to calculate average
function averageCalc(marks){
  let total = 0;
  let currentMark = students[stdLoop].marks;
  for (let mks = 0; mks < currentMark.length; mks++){
    total += currentMark[mks];
  }
  let average = total/currentMark.length;
  return average;
}
// console.log(average(students[3].marks));

// function to assign grade based on average
function GradeAssignment(average){
  if(average >= 80){
    return "A";
  } else if(average >= 70){
    return "B";
  } else if(average >= 60){
    return "C";
  } else if(average >= 50){
    return "D";
  } else{
    return "E";
  }
}
// console.log(`student ${students[0]}, grade: ${GradeAssignment((students[0].marks))}`);

// function to assign status pass/fail based on average
function StatusAssignment(average){
  if(average >= 60){
    return "PASS";
  } else{
    return "FAIL";
  }
}

// function to create a report
function reportGenerator(average){
  let report = [];

  for(stdLoop = 0; stdLoop < students.length; stdLoop++){
    let student = students[stdLoop];
    let average = averageCalc(students.marks);
    let grade = GradeAssignment(average);
    let status = StatusAssignment(average);

    let passCount = 0;
    let failCount = 0;

    let TopAverage = 0;
    let LowAverage = 1000;
    let TopStudent = null;
    let lowestStudent = null;

    // tracking number of status pass/fails
    if(status === "PASS"){
      passCount++;
    } else{
      failCount++;
    }

    report.push(
      {
        name: students[stdLoop].name,
        average: averageCalc(student.marks),
        grade: grade,
        status: status
      }
    )

    // top and low student calculation
    // top student
    if (average > TopAverage){
      TopAverage = average;
      TopStudent = students[stdLoop].name;
    }

    // low student
    if(average < LowAverage){
      LowAverage = average;
      lowestStudent = students[stdLoop].name;
    }
  }

  return {
    report,
    // passCount,
    // failCount,
    // TopStudent,
    // lowelstStudent
  };

  
}

// funtion to print summaary and report
function printReportandSummary(report){
  let {rreport, passCount, failCount, TopStudent, LowestStudent} = reportData;


  // printing students report line 
  for (let i = 0; i < report.length; i++){
    const r = report[i];
    console.log(`${r.name}: Avg ${r.average} | Grade ${r.grade} | ${r.status}`);
  }


// class summary printing
  console.log(`
    Class Summary:
    Students: ${students.length}
    Pass: ${passCount}
    Fail: ${failCount}
    Top Student: ${TopStudent} (${TopAverage})
    Lowest Student: ${LowestStudent} ${LowAverage}
    `);
}


// main calling of functions
const reportData = reportGenerator(students);
printReportandSummary(reportData);