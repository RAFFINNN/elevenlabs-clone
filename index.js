function newObj(name,age,gender) {
    let greet = {
        gd: " HI", 
        title: gender === "male" ? "MR" : "MS"
    }

    let vote;

if(age > 18){
     vote = "You can  vote";
    console.log(vote);
}else{
    vote = "You cannot vote"
}
    return `${greet.gd} ${greet.title} ${name} Age: ${age}. ${vote}`
}

console.log(newObj("Rana" , 23 , "male"));


