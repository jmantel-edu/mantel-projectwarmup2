// Heading Color Change Effect -- Heading periodically changes color every few seconds
// This part isn't to satisfy any part of the project requirements, it's just for fun
const HEADING = document.getElementById("heading");

function random(max) {
    // Returns a random integer from 0 to max (inclusive)
    return Math.floor(Math.random() * max + 1);
}

function headingColor() {
    let colors = ["#4A3735", "#1E2A29", "#160C0A", "#1C1918", "#072E08", "#243825"];
    HEADING.style.color = colors[random(5)];
}

setInterval(headingColor, 7000);

// Example Node
const exampleNode = {
    image: "./images/branching_hall.jpg",
    text: "Looks like this hall has two ways forward.",
    choices: ("Turn left", "Turn right", "Go back")
};

// Story Node Constructor & Creation
let storyNodes = []; // Empty list

function StoryNode(image, text, choices, isDeadEnd = false, deadEndMessage = "") {
    this.image = image; // str (Link to an image.)
    this.text = text; // str (The caption for the image.)
    this.choices = choices; // array[str...] (The list of choices to be displayed. No links cause those are optional right now)
    this.isDeadEnd = isDeadEnd; // bool (If enabled, will show deadEndMessage instead of the choices)
    this.deadEndMessage = deadEndMessage; // str (If isDeadEnd is set to true, will show instead of choices)
}

const EXTERIOR = new StoryNode("./images/exterior.jpg", "This is the exterior of the house. Gotta go in...", ["Go inside"]);
const HALL = new StoryNode("./images/hall.jpg", "The first hall of the house. I doubt that piano still plays. I can go upstairs from here.", ["Go back outside", "Go upstairs"]);
const BRANCHINGHALL = new StoryNode("./images/branching_hall.jpg", "Looks like there are two paths forward from here.", ["Go to the left path", "Go to the right path", "Go back downstairs"]);
const STUDY = new StoryNode("./images/study.jpg", "I don't want to know what was being looked at in here for the house to end up in this state. Nowhere else to go, but I can turn back", ["Back to the Branching Hall"]);
const DEADEND = new StoryNode("./images/dead_end.jpg", "There's a chilling presence in the air... I have a feeling that this is where the journey ends...", [], true, "There is nothing else you can do.");
storyNodes.push(EXTERIOR, HALL, BRANCHINGHALL, STUDY, DEADEND);

// Display Scene
const IMAGE = document.getElementById("image");
const CAPTION = document.getElementById("caption");
const CHOICES = document.getElementById("choices");

function displayScene(scene) {
    sceneContent = storyNodes[scene];
    IMAGE.src = sceneContent.image;
    CAPTION.innerText = sceneContent.text;
    CHOICES.innerHTML = "";
    if (sceneContent.isDeadEnd === true) {
        CHOICES.innerHTML = "<p>" + sceneContent.deadEndMessage + "</p>";
    } else {
        CHOICES.innerHTML += "<ul>";
        for (i = 0; i < sceneContent.choices.length; i++) {
            CHOICES.innerHTML += "<li>" + sceneContent.choices[i] + "</li>";
        }
        CHOICES.innerHTML += "</ul>";
    }
}