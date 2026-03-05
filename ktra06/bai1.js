const other = []; 
function add(event){
    event.preventDefault();
    let email = document.getElementById("mail").value ; 
    let pass = document.getElementById("pass").value; 
    if(email==""||pass==""){
        alert("Vui lòng nhập đầy đủ"); 
        return; 
    }
    let li = document.createElement("li"); 
    li.textContent=email + "-"+pass ; 
    document.getElementById("list").appendChild(li); 

    document.getElementById("mail").value =""; 
    document.getElementById("pass").value=""; 

    
    

}
function render(){
    let html =""; 
    // for(let i = 0 ; i<other.length ; i++){
    //     html +=`<li class="other">${other[i].mail}+${}</li>`
    // }
    // document.getElementById("list").innerHTML=html; 
    document.getElementById("list");

}
render(); 