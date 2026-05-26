// Car Game Scene

// Canvas Setup
const canvas = document.getElementById("myScene");
const ctx = canvas.getContext("2d");

requestAnimationFrame(drawScene);

canvas.width = 1500;
canvas.height = 800;
let road = document.getElementById("road-picture");
let cloud = document.getElementById("cloud-image");
let birds = document.getElementById("birds-image");
let trees = document.getElementById("trees");
let raceCars = document.getElementById("race-car");
let explosion = document.createElement("audio");
explosion.src = "sound/explosion.wav";

// Variables/Constants

function carY(num1, num2, num3) {
  const numbers = [num1, num2, num3];
  const randomIndex = Math.floor(Math.random() * numbers.length);
  return numbers[randomIndex];
}

const randomThreeNumber = carY(515, 585, 660);

{
}

function carX(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}
let randomTwoNumbers = carX(-20, 1300);

// Keyboard events
document.addEventListener("keydown", keydownHandler);
document.addEventListener("keyup", keyupHandler);

function keyupHandler(event) {
  if (event.code == "KeyW") {
    console.log("released W");
    wDown = false;
  }

  if (event.code == "KeyA") {
    console.log("released A");
    aDown = false;
  }

  if (event.code == "KeyD") {
    console.log("released D");
    dDown = false;
  }
}

function keydownHandler(event) {
  if (event.code == "KeyW") {
    console.log("pressed W");
    wDown = true;
  }

  if (event.code == "KeyA") {
    console.log("pressed A");
    aDown = true;
  }

  if (event.code == "KeyD") {
    console.log("pressed D");
    dDown = true;
  }
}

// Car Variables
let car0 = {
  img: raceCars,
  x: carX(-20, 1300),
  y: carY(515, 585, 660),
  w: 200,
  h: 120,
  deltaSpeed: Math.floor(Math.random() * 5) + 2,
};
let car1 = {
  img: raceCars,
  x: carX(-20, 1300),
  y: carY(515, 585, 660),
  w: 200,
  h: 120,
  deltaSpeed: Math.floor(Math.random() * 5) + 2,
};
let car2 = {
  img: raceCars,
  x: carX(-20, 1300),
  y: carY(515, 585, 660),
  w: 200,
  h: 120,
  deltaSpeed: Math.floor(Math.random() * 5) + 2,
};
let car3 = {
  img: raceCars,
  x: carX(-20, 1300),
  y: carY(515, 585, 660),
  w: 200,
  h: 120,
  deltaSpeed: Math.floor(Math.random() * 5) + 2,
};
let car4 = {
  img: raceCars,
  x: carX(-20, 1300),
  y: carY(515, 585, 660),
  w: 200,
  h: 120,
  deltaSpeed: Math.floor(Math.random() * 5) + 2,
};
let car5 = {
  img: raceCars,
  x: carX(-20, 1300),
  y: carY(515, 585, 660),
  w: 200,
  h: 120,
  deltaSpeed: Math.floor(Math.random() * 5) + 2,
};

let allCars = [car0, car1, car2, car3, car4, car5];
let wDown;
let aDown;
let dDown;

function drawScene() {
  // Redraw Background
  ctx.fillStyle = "lightgreen";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Set background

  // Sun
  ctx.fillStyle = "yellow";
  ctx.beginPath();
  ctx.arc(140, 90, 40, 0, 2 * Math.PI);
  ctx.fill();

  // Clouds
  clouds(cloud, 100, 0, 200, 300);

  // Trees
  Trees(trees, 70, 230, 200, 270);
  Trees(trees, 230, 230, 200, 270);
  Trees(trees, 390, 230, 200, 270);
  Trees(trees, 550, 230, 200, 270);
  Trees(trees, 710, 230, 200, 270);
  Trees(trees, 870, 230, 200, 270);
  Trees(trees, 1030, 230, 200, 270);
  Trees(trees, 1190, 230, 200, 270);

  // Birds
  ctx.drawImage(birds, 500, 0, 500, 250);

  // Road
  ctx.drawImage(road, 0, 500, 1500, 300);

  // Animation
  for (let i = 0; i < allCars.length; i++) {
    ctx.drawImage(
      allCars[i].img,
      allCars[i].x,
      allCars[i].y,
      allCars[i].w,
      allCars[i].h
    );
  }
  // Make cars move to the right
  for (let i = 0; i < allCars.length; i++) {
    allCars[i].x += allCars[i].deltaSpeed;
  }

  // Make cars reappear at the left side of the screen in a random position
  for (let i = 0; i < allCars.length; i++) {
    if (allCars[i].x > canvas.width) {
      allCars[i].x = -200;
      allCars[i].y = carY(515, 585, 660);
    }
  }

  // Check collisions
  for (let i = 0; i < allCars.length; i++) {
    for (let j = 0; j < allCars.length; j++) {
      if (allCars[i] != allCars[j]) {
        if (hasCollided(allCars[i], allCars[j])) {
          gameOver();
          allCars[i].x = carX(-20, 1300);
        }
      }
    }
  }
  // If 'd' is pressed, add +0.1 speed to the cars
  if (dDown) {
    for (let i = 0; i < allCars.length; i++) {
      allCars[i].deltaSpeed += 0.1;
    }
  }

  // If 'a' is pressed, slow down cars
  if (aDown) {
    for (let i = 0; i < allCars.length; i++) {
      allCars[i].deltaSpeed -= 0.1;
    }
  }

  // if 'w' is pressed,  reload page
  if (wDown) {
    window.location.reload();
  }

  // Helper functions
  function gameOver() {
    explosion.play();
  }

  function clouds(cloud, x, y, w, h) {
    ctx.drawImage(cloud, x, y, w, h);
  }

  function Trees(trees, x, y, w, h) {
    ctx.drawImage(trees, x, y, w, h);
  }

  function hasCollided(car1, car2) {
    if (
      car2.x + car2.w > car1.x &&
      car2.x < car1.x + car1.w &&
      car1.y == car2.y
    ) {
      return true;
    } else {
      return false;
    }
  }

  requestAnimationFrame(drawScene);
}
