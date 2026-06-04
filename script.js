const horrorSound =
new Audio("sounds/horror.mp3");

const notificationSound =
new Audio("sounds/notification.mp3");

const bgmusic =
document.getElementById("bgmusic");

const story = {

start: {

    text:
    "It is 9 PM. Your best friend Anjali disappears from the college campus. Suddenly your phone vibrates with a message: DON'T TRUST ANYONE.",

    background:
    "images/classroom.jpg",

    choices: [

        {
            text:"Go To Classroom",
            next:"classroom"
        },

        {
            text:"Check Hostel",
            next:"hostel"
        }

    ]
},

classroom: {

    text:
    "The classroom lights flicker. You find Anjali's bag covered with blood.",

    background:
    "images/classroom.jpg",

    choices: [

        {
            text:"Open The Bag",
            next:"bag"
        },

        {
            text:"Run Away",
            next:"runEnding"
        }

    ]
},

hostel: {

    text:
    "A frightened student whispers that the principal hides dark secrets underground.",

    background:
    "images/hostel.jpg",

    choices: [

        {
            text:"Go To Basement",
            next:"basement"
        },

        {
            text:"Call Police",
            next:"policeEnding"
        }

    ]
},

bag: {

    text:
    "Inside the bag you discover a pendrive containing hidden CCTV footage.",

    background:
    "images/horror.jpg",

    choices: [

        {
            text:"Watch Footage",
            next:"footage"
        },

        {
            text:"Destroy Pendrive",
            next:"badEnding"
        }

    ]
},

footage: {

    text:
    "The footage reveals Rahul kidnapping Anjali near the basement corridor.",

    background:
    "images/horror.jpg",

    choices: [

        {
            text:"Confront Rahul",
            next:"fight"
        },

        {
            text:"Save Anjali Secretly",
            next:"trueEnding"
        }

    ]
},

fight: {


    text:
    "Rahul suddenly attacks you in darkness.",

    background:
    "images/horror.jpg",

    choices: [

        {
            text:"Fight Back",
            next:"heroEnding"
        },

        {
            text:"Escape",
            next:"escapeEnding"
        }

    ]
},

basement: {
    

    text:
    "You discover illegal experiments happening under the college.",

    background:
    "images/basement.jpg",

    choices: [

        {
            text:"Record Evidence",
            next:"truthEnding"
        },

        {
            text:"Hide Silently",
            next:"horrorEnding"
        }



    ]
},

heroEnding: {

    text:
    "You save Anjali and expose Rahul. HERO ENDING.",

    background:
    "images/classroom.jpg",

    choices:[]
},

escapeEnding: {

    text:
    "You survive but Anjali is never found again. SAD ENDING.",

    background:
    "images/horror.jpg",

    choices:[]
},

trueEnding: {

    text:
    "You uncover the entire college conspiracy. TRUE ENDING.",

    background:
    "images/basement.jpg",

    choices:[]
},

horrorEnding: {

    text:
    "Something grabs you from the darkness. HORROR ENDING.",

    background:
    "images/horror.jpg",

    choices:[]
},

truthEnding: {

    text:
    "Police arrest the principal. JUSTICE ENDING.",

    background:
    "images/basement.jpg",

    choices:[]
},

runEnding: {

    text:
    "You escaped safely but abandoned your friend. COWARD ENDING.",

    background:
    "images/hostel.jpg",

    choices:[]
},

policeEnding: {

    text:
    "Police discover a secret criminal network inside the college. SECRET ENDING.",

    background:
    "images/basement.jpg",

    choices:[]
},

badEnding: {

    text:
    "You destroyed the only evidence. BAD ENDING.",

    background:
    "images/horror.jpg",

    choices:[]
}

};

function typeWriter(text, element){

    element.innerHTML = "";

    let index = 0;

    function typing(){

        if(index < text.length){

            element.innerHTML += text.charAt(index);

            index++;

            setTimeout(typing, 40);
        }
    }

    typing();
}

function startGame(scene){
    if(scene === "start"){

    notificationSound.play();
}
document.body.style.opacity = "0.3";

setTimeout(() => {

    document.body.style.opacity = "1";

}, 300);
    const currentScene = story[scene];

    const storyText =
    document.getElementById("story-text");

    const choicesDiv =
    document.getElementById("choices");

document.body.style.backgroundImage =
"url('" + currentScene.background + "')";

    typeWriter(currentScene.text, storyText);

    choicesDiv.innerHTML = "";

    if(scene === "horrorEnding"){

    horrorSound.currentTime = 0;

    horrorSound.play();
}

    currentScene.choices.forEach(choice => {
if(currentScene.choices.length === 0){

    const restartBtn =
    document.createElement("button");

    restartBtn.innerText = "🔄 Play Again";

    restartBtn.onclick = () => {

        startGame("start");
    };

    choicesDiv.appendChild(restartBtn);
}        

        const button =
        document.createElement("button");

        button.innerText = choice.text;

        button.onclick = () => {

          bgmusic.play(); 

            

            startGame(choice.next);
        };

        choicesDiv.appendChild(button);
    });
if(currentScene.choices.length === 0){

    const restartBtn =
    document.createElement("button");

    restartBtn.innerText =
    "🔄 Play Again";

    restartBtn.onclick = () => {

        startGame("start");
    };

    choicesDiv.appendChild(restartBtn);
}    
}

startGame("start");