let cardsEL = document.getElementById("cards-el")
let sumEL = document.getElementById("sum-el")
let askEl = document.getElementById("ask")
let messageEl = document.getElementById("message-el")

firstCard = Math.floor(Math.random()*13)+1
secondCard = Math.floor(Math.random()*13)+1
if (firstCard > 10) {
    firstCard = 10
}
if (secondCard > 10) {
    secondCard = 10
}
sum = firstCard + secondCard
let chosenCards = []
chosenCards.push(firstCard)
chosenCards.push(secondCard)
let status = true
let isAlive = true
let start = false


let message = {
    credit : "Credits: ",
    amount : "$1000"
}

messageEl.textContent = message.credit + message.amount



function startGame() {

    if (status == true) {
        start = true
        cardsEL.textContent = "Cards: " +chosenCards[0] + " " + chosenCards[1]
        sumEL.textContent = "Sum: " + sum
        if (sum === 21) {
            askEl.textContent = "You've got a blackjack!"
            // status = true
            // isAlive = false
        }
        else if (sum < 21) {
            askEl.textContent = "Do you want to draw a new card?"
            // status = false
            // isAlive = true
        }
        else {
            askEl.textContent = "You're out of the game!"
            // status = false
            // isAlive = false
        }
        

    }
}

function newCard() {

   status = false 

    if (isAlive == true && start == true) {

     chosenCards.push(Math.floor(Math.random()*12)+1)
    if (chosenCards[chosenCards.length-1] > 10) {
        chosenCards[chosenCards.length-1] = 10
        sum += chosenCards[chosenCards.length-1]
    }
     else {
        sum += chosenCards[chosenCards.length-1]
    }

        

        if (sum < 21) {
                    cardsEL.textContent += " " + chosenCards[chosenCards.length-1]
                    sumEL.textContent = "Sum: " + sum
                    
                    askEl.textContent = "Do you want to draw a new card?"
                    isAlive = true
                    
                }
                
        else if ( sum > 21) {
                    cardsEL.textContent += " " + chosenCards[chosenCards.length-1]
                    sumEL.textContent = "Sum: " + sum
                    isAlive = false
                    askEl.textContent = "You're out of the game!"
                    

                    
        }
            

        else {
                    cardsEL.textContent += " " + chosenCards[chosenCards.length-1]
                    sumEL.textContent = "Sum: " + sum
                    
                    askEl.textContent = "You've got a blackjack!"
                    isAlive = false
                    
            
        }
            
        
        
    }

}


