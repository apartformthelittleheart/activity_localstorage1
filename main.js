function savegoal(){
   user_input= document.getElementById("dailygoal").value
   localStorage.setItem("dailygoal" , user_input)
   alert("Goal Saved Successfully!!")
}
function viewgoal(){
  user_goal= localStorage.getItem("dailygoal")
   document.getElementById("savedgoal").innerHTML="Today's Goal:"+user_goal;
}
function removegoal(){
    localStorage.removeItem("dailygoal")
    document.getElementById("savedgoal").innerHTML=""
    alert("Goal Removed Successfully")
}