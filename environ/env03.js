let clickCount = 0;
let houseLocation = "North Caldwell, New Jersey";

// Array
let fridgeItems = [
    "an unlimited stash of gabagool",
    "fresh mozzarella",
    "a carton of orange juice (with some pulp)",
    "leftover baked ziti"
];

// Object
let mainResident = {
    name: "Tony Soprano",
    mood: "hungry",
    ducksInPool: 4,
    isHome: true
};

// Button 1: Show variable + click count
$("#btn-house").click(function () {
    clickCount = clickCount + 1;
    let text = "<p><strong>Location:</strong> " + houseLocation + "</p>";
    text = text + "<p>Total house inspections: " + clickCount + "</p>";
    $("#environment-output").html(text);
    $("#environment-output").show();
});

// Button 2: Reveal items from the array one by one
$("#btn-fridge").click(function () {
    clickCount = clickCount + 1;
    let index = (clickCount - 1) % fridgeItems.length;
    let text = "<p>You opened the fridge and found: <strong>" + fridgeItems[index] + "</strong>.</p>";
    $("#environment-output").html(text);
    $("#environment-output").show();
});

// Button 3: Show properties from the object
$("#btn-tony").click(function () {
    clickCount = clickCount + 1;
    let text = "<p><strong>Resident:</strong> " + mainResident.name + "</p>";
    text = text + "<p><strong>Current Mood:</strong> " + mainResident.mood + "</p>";
    text = text + "<p><strong>Ducks in the pool:</strong> " + mainResident.ducksInPool + "</p>";
    $("#environment-output").html(text);
    $("#environment-output").show();
});