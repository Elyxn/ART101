function changeVibe(vibe) {
    if (vibe == "calm") {
        $("#house-status").html("Status: Peaceful Backyard Morning");
        $("#environment-output").html("<p>The ducks landed in the pool! Tony is relaxed in his bathrobe with some orange juice.</p>");
        $("#environment-output").css("background-color", "#e0f7fa");
        $("#environment-output").css("color", "#006064");
        $("#environment-output").show();
    }
    else {
        $("#house-status").html("Status: Kitchen Emergency!");
        $("#environment-output").html("<p>The fridge is completely out of gabagool! Tony is slamming the refrigerator door.</p>");
        $("#environment-output").css("background-color", "#ffebee");
        $("#environment-output").css("color", "#b71c1c");
        $("#environment-output").show();
    }
}

// Button 1 passes "calm" into the function
$("#btn-calm").click(function () {
    changeVibe("calm");
});

// Button 2 passes "stressed" into the function
$("#btn-stressed").click(function () {
    changeVibe("stressed");
});