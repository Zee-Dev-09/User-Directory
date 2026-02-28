let user_list=document.getElementById("user_list")
user_list.innerHTML=""

async function getUser(){
    
    let response=await fetch("https://jsonplaceholder.typicode.com/users")
    let data=await response.json()
     console.log(data[0].name)
     for(user of data){
        console.log(user.name)
        let white_card=document.createElement("div")
        white_card.className="white-card"

        white_card.innerHTML=`
        
    <div class="name-card"><p><b>${user.name}</b></p></div>

        <div class="">
        <p><b>${user.email}</b></p>
        <p><b>${user.phone}</b></p>
        </div>
        <div class="">
        <p class="name-two"><b>${user.company.name}</b></p>
        </div>
        `

        user_list.appendChild(white_card)











    }

}

getUser()