var buttons =document.querySelectorAll(".btn")
var input =document.querySelector(".inp")
var equalBtn= document.querySelector(".equal-btn")
var clBtn= document.querySelector(".CL-btn")
var dlBtn= document.querySelector(".DL-btn")
var expression=""



buttons.forEach(function(btn){
    btn.onclick=function(){
        input.value+=btn.textContent
        expression+=btn.textContent
    }
}
)

equalBtn.onclick=function(){
    var result=eval(expression)
    input.value=result
    expression=""+result
}

clBtn.onclick=function(){
    input.value=""
    expression=""
}

dlBtn.onclick=function(){
    if(expression!=""){
    input.value=expression.slice(0,-1)
    expression=input.value
    }
}