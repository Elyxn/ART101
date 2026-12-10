// env03.js
let interactionCount = 0;
let envName = "The Neon Greenhouse";

let discoveries = [
    "Bioluminescent moss humming at 60Hz",
    "A cracked glass ceiling dripping warm rain",
    "An abandoned cassette player looping static",
    "Vines growing around an old CRT monitor"
];

let guardian = {
    name: "Spore-09",
    role: "botanical caretaker",
    energyLevel: 84,
    isAwake: true
};

// Button 1: Reveal Environment Title
$("#btn-title").click(function () {
    interactionCount = interactionCount + 1;
    $("#environment-output").html("<h2>Location: " + envName + "</h2>");
});

// Button 2: Cycle through the array on each click
$("#btn-scan").click(function () {
    interactionCount = interactionCount + 1;
    let index = (interactionCount - 1) % discoveries.length; // Loops cleanly without hitting 'undefined'
    $("#environment-output").html("<p><strong>Sensor Reading:</strong> " + discoveries[index] + "</p>");
});

// Button 3: Reveal Object Properties
$("#btn-guardian").click(function () {
    interactionCount = interactionCount + 1;
    let bio = "<p><strong>Entity:</strong> " + guardian.name + " (" + guardian.role + ")</p>";
    bio = bio + "<p><strong>Battery:</strong> " + guardian.energyLevel + "%</p>";
    $("#environment-output").html(bio);
});