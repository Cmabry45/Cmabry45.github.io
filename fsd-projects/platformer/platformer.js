$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid();


    // TODO 2 - Create Platforms
// creatPlatform(x, y, width, height, "color")
createPlatform(500, 600, 20, 290);
createPlatform(300, 700, 50, 50, "red");
createPlatform(900, 600, 50, 50, "blue");
createPlatform(600, 500, 50, 50, "orange");
createPlatform(1100, 500, 350, 20, "green");
createPlatform(1100, 390, 200, 20, "blue");
createPlatform(1300, 280, 350, 20, "red");
createPlatform(1100, 200, 50, 50, "yellow");
createPlatform(900, 300, 50, 50, "green");
createPlatform(700, 200, 50, 50, "orange");
createPlatform(500, 300, 50, 50, "red");
createPlatform(180, 260, 200, 20, "blue");
createPlatform(100, 200, 50, 50, "yellow");

    // TODO 3 - Create Collectables
createCollectable("steve", 1300, 50,);
createCollectable("diamond", 200, 170, 0.5, 0.7);
createCollectable("steve", 200, 50,);
createCollectable("steve", 700, 50,);
 createCollectable("diamond", 600, 170, 0.5, 0.7);
 createCollectable("steve", 200, 700,);
    
    // TODO 4 - Create Cannons
   createCannon("top", 200, 700);
createCannon("right", 600, 2000);
   createCannon("top", 460, 800);
    createCannon("bottom", 970, 2000);
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
