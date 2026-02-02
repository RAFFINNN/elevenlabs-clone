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

// console.log(newObj("Rana" , 23 , "male"));

let arr = [1,2,3,5,6,7,8];

let result = arr.filter((arr) => {
    return arr % 2 == 0;
});

// console.log(result);

let arr1 = [
  { name: "Rana", age: 23 },
  { name: "Aman", age: 16 },
  { name: "Neha", age: 19 }
];

let solution = (arr1) => {
    return arr1.filter(user => user.age > 18)
}

// console.log(solution(arr1));

let arr2 = [
    {
        name: "Rana sheikh",
        age: 24,
        sex: "male"
    },

    {
        name: "YUsuf sheikh",
        age: 22,
        sex: "male"
    },

    {
        name: "MAriYm sheikh",
        age: 54,
        sex: "female"
    },

    {
        name: "Abbas sheikh",
        age: 34,
        sex: "male"
    },

    {
        name: "fatima sheikh",
        age: 14,
        sex: "female"
    }
];

function getAdultMales(users) {
  return users.filter(user => user.age > 18 && user.sex === "male");
}

console.log(getAdultMales(arr2));




