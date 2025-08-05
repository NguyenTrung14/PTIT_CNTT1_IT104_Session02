function getStudentSummary(student){
    const {name, age, listMonhoc}=student;
    const totalScore=listMonhoc.reduce((sum,subject)=> sum + subject,0);
    const avgScore = (totalScore/listMonhoc.length).toFixed(2);
    let rank;
    if(avgScore>=8.5){
        rank="Hoc sinh gioi";
    }else if(avgScore>= 7 ){
        rank="Hoc sinh kha";
    }else if(avgScore>=5){
        rank="Hoc sinh trung binh";
    }else{
        rank="Hoc sinh yeu";
    }

    const bestScore=listMonhoc.reduce((max,curr) => curr.score > max.score ? curr:max);
    const worstScore=listMonhoc.reduce((min,curr) => curr.score < min.score ? curr:min);

    console.log(`${name} is ${age} years old.`);
    console.log(`Average score: ${avgScore} → ${rank}`);
    console.log(`Best subject: ${bestScore.subject} (${bestScore.score})`);
    console.log(`Weakest subject: ${worstScore.subject} (${worstScore.score})`);
}