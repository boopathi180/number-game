var randomNumber=Math.floor(Math.random()*100)+1;
var attempts=0;


function guessing(){
    var guess=parseInt(document.getElementById('guessInput').value);
    attempts++;
    if(guess===randomNumber){
        display("Congratulations You won the Game in "+attempts+"attempts");
        document.getElementById('btn').disabled=true;
    }
    else if(guess<randomNumber){
        display("The Number is too low try a higher Number");
    }
    else{

        display("The Number is too high try a Lower Number");
    }
}
function display(msg){
    document.getElementById('msg').textContent=msg;
}