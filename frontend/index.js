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

function randomUser(){
    fetch("https://randomuser.me/api/")
        .then(response => response.json())
        .then(data => {
            var user = data.results[0];
            var userImage=document.querySelector("img");
            var userName=document.querySelector("h3");
            var userGender=document.querySelector("p");
            userImage.src=user.picture.large;
            userName.innerHTML=user.name.first + " " + user.name.last;
            userGender.innerHTML=user.gender;
        });
 }

