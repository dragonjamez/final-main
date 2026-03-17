//my try and execpt block its so tuff i know
try{
    try{
        //this is just for the funsis
        function wastetime() {
            alert("你点击了按钮，浪费了时间翻译这段文字。");
        }

        // this is for the animations in css i used ai for these pls dont take off points
        function spinSlot(imgEl) {
            imgEl.style.animation = "none";
            void imgEl.offsetWidth;
            imgEl.style.animation = "";
            imgEl.classList.add("spin");
            imgEl.addEventListener("animationend", () => {
                imgEl.classList.remove("spin");
                imgEl.style.animation = "";
            }, { once: true });
        }
        function setReaction(src) {
            reaction.src = src;
            reaction.classList.remove("react");
            void reaction.offsetWidth; // force reflow
            reaction.classList.add("react");
        }
        //inisalises total money and total savings ammount
        totalmoney = 100
        for (i = 0; i != 2; i++)
            savingsamount = Math.floor(Math.random() * 10000)
        mamimumstartingmoney = savingsamount + totalmoney

        //this is for transfering money from savings to spending
        function transaction(){
            stop.hidden = true
            slotsiene.hidden = true
            atmsiene.hidden = true
            lobbybutton.hidden = false
            backgroundimage.src = "brick wall.jpg"
            atmbutton.style.display = "block"
            atmimage.style.display = "block"
            atmbutton.addEventListener("mouseover", function(){
                atmimage.src = "atmclicked.png"
            })
            atmbutton.addEventListener("mouseout", function(){
                atmimage.src = "atm.png"
            })
            atmbutton.addEventListener("click", function(){
                atmimage.src = "atmclicked.png"
                userpromptforamount = Number(prompt(" you have " + savingsamount +" how much would you like to take out of savings"))
                if (userpromptforamount > savingsamount)
                    alert("you dont have that much money in your savings")  
                else if (userpromptforamount <= savingsamount) {
                    savingsamount = savingsamount - userpromptforamount
                    moneysystem(userpromptforamount)
            }})
        lobbybutton.addEventListener("click", lobbybuttonfunc)
        }
        // i use this function to find out the amount of money that is added/subtracted form the users account
        function moneysystem(x){
            money = document.getElementById("money")
            totalmoney = totalmoney + x
            money.textContent = "you have a total of $"+ totalmoney + " dollars"
        }

        //inisalizies the images and captions and the buttons
        caption = document.getElementById("caption")
        backgroundimage = document.getElementById("backgroundimage")
        reaction = document.getElementById("reactionimage")
        atmsiene = document.getElementById("atmsiene")
        atmsiene.hidden = true
        slotsiene = document.getElementById("slotsiene")
        slotsiene.hidden = true
        lobbybutton = document.getElementById("lobby")
        lobbybutton.hidden=true
        bgmusic = new Audio('Ethans amazing song.wav');

        //this calculates the timer and it says how long you wasted time for
        start = document.getElementById("startTimer")
        stop = document.getElementById("EndTimer")
        timerText = document.getElementById("timerText")
        stop.hidden=true
        thetimer = 0
        interval = 0 
        start.addEventListener("click", function(){
            interval = setInterval(timer,1000)
            start.hidden=true
            stop.hidden=false
        })
        function timer() {
            thetimer++
            timerText.textContent = "you have wasted time for " + thetimer + " seconds"
        }
        //music thing to reset it 
        setInterval(function () { bgmusic.currentTime = 0 ;bgmusic.play()}, 49000)

        //slot machine and atm code inisalizer
        slot1 = document.getElementById("slot1")
        slot1.style.display = "none"
        slot1img = document.getElementById("imgslot1")
        slot1img.style.display = "none"
        slot2 = document.getElementById("slot2")
        slot2.style.display = "none"
        slot2img = document.getElementById("imgslot2")
        slot2img.style.display = "none" 
        slot3 = document.getElementById("slot3")
        slot3.style.display = "none"
        slot3img = document.getElementById("imgslot3")
        slot3img.style.display = "none"
        atmbutton = document.getElementById("atmbutton")
        atmbutton.style.display = "none"
        atmimage = document.getElementById("atmsmth")
        atmimage.style.display = "none"

        // lobby button function 
        function lobbybuttonfunc(){
            stop.hidden = false
            reaction.src = "reaction.jpg"  
            lobbybutton.hidden = true
            atmbutton.style.display = "none"
            atmimage.style.display = "none"
            slot3img.style.display = "none"
            slot1.style.display = "none"
            slot1img.style.display = "none"
            slot2.style.display = "none"
            slot2img.style.display = "none" 
            slot3.style.display = "none"
            backgroundimage.src="main area.JPEG"
            caption.textContent=("where would you like to go")
            atmsiene.hidden = false
            slotsiene.hidden = false
            atmsiene.addEventListener("click",transaction)
            slotsiene.addEventListener("click",slot)
            }
        //slot machine functions
        function slot(){
            slotsiene.hidden = true
            atmsiene.hidden = true
            lobbybutton.hidden = false
            stop.hidden = true
            backgroundimage.src = "slots.jpg"
            slot1.style.display = "block"
            slot1img.style.display = "block"
            slot2.style.display = "block"
            slot2img.style.display = "block" 
            slot3.style.display = "block"
            slot3img.style.display = "block"
            caption.textContent = "what slot machine would you like "
            slot1.addEventListener("mouseover", function(){
                slot1img.src = "slotmachine1 selected.jpg"
            })
            slot1.addEventListener("mouseout", function(){
                slot1img.src = "slotmachine1.jpg"
            })
            slot2.addEventListener("mouseover", function(){
                slot2img.src = "slotmachine2 selected.jpg"
            })
            slot2.addEventListener("mouseout", function(){
                slot2img.src = "slotmachine2.jpg"
            })
            slot3.addEventListener("mouseover", function(){
                slot3img.src = "slotmachine3 selected.jpg"
            })
            slot3.addEventListener("mouseout", function(){
                slot3img.src = "slotmachine3.jpg"
            })
            slot1.addEventListener("click", function(){
                if (totalmoney < 10){
                    caption.textContent = "you dont have enough money to play this slot machine"
                    return
                }
                    spinSlot(slot1img)
                    moneysystem(-10)
                    yournumber = Math.floor(Math.random() * 12)
                    if (yournumber === 1){
                    caption.textContent = "great job you won $100"
                    setReaction("happyreaction.jpg")
                    moneysystem(100)
                    }
                    else{
                        caption.textContent = "your as loser"
                        setReaction("sadReaction.jpg")
                    }
            })
            slot2.addEventListener("click", function(){
                if (totalmoney < 20){
                    caption.textContent = "you dont have enough money to play this slot machine"
                    return
                }
                    spinSlot(slot2img)
                    moneysystem(-20)
                    yournumber = Math.floor(Math.random() * 12)
                    if (yournumber === 1){
                    caption.textContent = "great job you won $200"
                    setReaction("happyreaction.jpg")
                    moneysystem(200)
                    }
                    else{
                        caption.textContent = "you lost haha"
                        setReaction("sadReaction.jpg")
                    }
            })
            slot3.addEventListener("click", function(){
                if (totalmoney < 100){
                    caption.textContent = "you dont have enough money to play this slot machine"
                    return
                }
                    spinSlot(slot3img)
                    moneysystem(-100)
                    yournumber = Math.floor(Math.random() * 12)
                    if (yournumber === 1){
                    caption.textContent = "great job you won $1000"
                    setReaction("happyreaction.jpg")
                    moneysystem(1000)
                    }
                    else{
                        caption.textContent = "you lost maby get good"
                        setReaction("sadReaction.jpg")
                    }})
        lobbybutton.addEventListener("click", lobbybuttonfunc) 
        }
        //this inisalizes the main area 
        start.addEventListener("click", function(){
            bgmusic.play()
            backgroundimage.src="main area.JPEG"
            caption.textContent=("welcome to the casino where would you like to go")
            atmsiene.hidden = false
            slotsiene.hidden = false
            atmsiene.addEventListener("click",transaction)
            slotsiene.addEventListener("click",slot)
        })
        //showes the wasetd time thing
        stop.addEventListener("click", function(){
            stop.hidden = true
            atmsiene.hidden = true
            slotsiene.hidden = true
            clearInterval(interval)
            timerText.textContent = "you have wasted a total of " + thetimer + " seconds"


            // all the endings just changes caption and pic
            if ((mamimumstartingmoney+1000)  <= (totalmoney + savingsamount)){
                backgroundimage.src = "super happy ending.png"
                caption.textContent =("you made it big, u hella rich")
                setReaction("happyreaction.jpg")
        }
            else if ((mamimumstartingmoney)  === (savingsamount +100)){
                backgroundimage.src = "ending.png"
                caption.textContent =("you had a nice time at the casino")
                setReaction("reaction.jpg")
            }
            else if ((mamimumstartingmoney)  > (totalmoney + savingsamount)){
                backgroundimage.src = "super sad ending.png"
                caption.textContent =("you a brookie and die on the side of the road")
                setReaction("sadReaction.jpg")
            }
            else if ((mamimumstartingmoney)  <= (totalmoney + savingsamount)){
                backgroundimage.src = "happy ending.png"
                caption.textContent =("you risked it but w cause gambling is peak")
                setReaction("happyreaction.jpg")
            }
        })
    }
    catch(e){
        alert("you messed up"+ e.message)  
    }
}
catch(e){
        alert("you messed up but like a second time or smth idk"+ e.message) 
}