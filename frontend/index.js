var users=[
    {
        name:"John Doe",
        gender:"Male",
        image:"john.png"
    },
    {
        name:"Jane Doe",
        gender:"Female",
        image:"jane.png"
    }
]

var curId=0;

function toggleUser(){
    if(curId==0){
        curId=1;
    }else{
        curId=0;
    }

    var userImage=document.querySelector("img");
    var userName=document.querySelector("h3");
    var userGender=document.querySelector("p");
    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;

}

// function randomUser(){
//     var randomId=Math.floor(Math.random()*users.length);
// }
