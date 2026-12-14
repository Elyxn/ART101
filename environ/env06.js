let isNight = false;

// 1. Click event: Toggle Day and Night mode
$("#sky-orb").click(function () {
  isNight = !isNight;
  $("#environment").toggleClass("night-mode");

  if (isNight) {
    $(this).text("🌙");
    $("#env-log").text("Night falls over the clearing.");
  } else {
    $(this).text("☀️");
    $("#env-log").text("The sun rises and warms the clearing.");
  }
});

// 2. Hover event: Startle the hidden spirit out of the bush
$("#bush").hover(
  function () {
    $("#spirit").stop(true, true).fadeIn(250);
    $("#env-log").text("You disturbed a hidden forest spirit!");
  },
  function () {
    $("#spirit").stop(true, true).fadeOut(400);
    $("#env-log").text("The spirit retreated back into the leaves.");
  }
);

// 3. Double-click event: Activate the ancient rune stone
$("#ancient-stone").dblclick(function () {
  $(this).toggleClass("glowing-stone");
  $("#secret-rune").stop(true, true).slideToggle(300);
  $("#env-log").text("The ancient stone hums with energy.");
});

// 4. Keydown event: Press 'W' to animate wind blowing leaves across the scene
$(document).keydown(function (event) {
  if (event.key === "w" || event.key === "W") {
    $("#env-log").text("A sudden gust of wind sweeps across the trees!");

    // Reset leaves to the left edge, then animate them across
    $("#leaf-1").stop(true, true).css({ left: "-40px", top: "120px" }).animate({
      left: "105%",
      top: "260px"
    }, 1800);

    $("#leaf-2").stop(true, true).css({ left: "-80px", top: "210px" }).animate({
      left: "105%",
      top: "80px"
    }, 2200);
  }
});