const alphabet = [
  "q",
  "w",
  "e",
  "r",
  "t",
  "y",
  "u",
  "i",
  "o",
  "p",
  "a",
  "s",
  "d",
  "f",
  "g",
  "h",
  "j",
  "k",
  "l",
  "z",
  "x",
  "c",
  "v",
  "b",
  "n",
  "m",
];

const words = [
  "APPLE",
  "TIGER",
  "HOUSE",
  "CHAIR",
  "OCEAN",
  "PIZZA",
  "SNAKE",
  "TABLE",
  "PLANT",
  "CLOUD",
  "MUSIC",
  "RIVER",
  "SUGAR",
  "TOWER",
  "BEACH",
  "BREAD",
  "JAVASCRIPT",
  "ELEPHANT",
  "GUITAR",
  "MOUNTAIN",
  "KEYBOARD",
  "SANDWICH",
  "UMBRELLA",
  "DOLPHIN",
  "VOLCANO",
  "PUZZLE",
  "GALAXY",
  "WHISPER",
  "JACKET",
  "TORNADO",
  "PENGUIN",
  "CRYSTAL",
  "HARVEST",
  "SHADOW",
  "TRUMPET",
  "CACTUS",
  "MERMAID",
  "THUNDER",
  "BICYCLE",
  "PYRAMID",
  "BLANKET",
  "COMPASS",
  "DRAGON",
  "FESTIVAL",
  "GLACIER",
  "CAPSULE",
  "FALCON",
  "HORIZON",
  "LANTERN",
  "MAGNET",
  "ORCHARD",
  "RAINBOW",
  "SATELLITE",
  "TREASURE",
  "VELVET",
  "WHIRLWIND",
  "ADVENTURE",
  "BUTTERFLY",
  "CHOCOLATE",
  "DINOSAUR",
  "EARTHQUAKE",
  "FIREFIGHTER",
  "GRASSHOPPER",
  "HELICOPTER",
  "INSTRUMENT",
  "JOURNALIST",
  "KALEIDOSCOPE",
  "LIGHTHOUSE",
  "MICROSCOPE",
  "NEIGHBORHOOD",
  "OBSERVATORY",
  "PHOTOGRAPH",
  "QUICKSAND",
  "REFRIGERATOR",
  "SKYSCRAPER",
  "TELEVISION",
  "UNIVERSITY",
  "VEGETABLE",
  "WATERFALL",
  "XYLOPHONE",
  "YESTERDAY",
  "ALGORITHM",
  "DATABASE",
  "FUNCTION",
  "VARIABLE",
  "COMPILER",
  "FRAMEWORK",
  "DEBUGGING",
  "RECURSION",
  "INTERFACE",
  "COMPONENT",
  "TERMINAL",
  "REPOSITORY",
  "DEPLOYMENT",
  "ENDPOINT",
  "MIDDLEWARE",
  "GIRAFFE",
  "OCTOPUS",
  "BUTTERFLY",
  "CHAMELEON",
  "HEDGEHOG",
  "KANGAROO",
  "FLAMINGO",
  "PEACOCK",
  "SQUIRREL",
  "RACCOON",
  "WOLVERINE",
  "ANTELOPE",
  "SEAHORSE",
  "PLATYPUS",
  "ARMADILLO",
  "SPAGHETTI",
  "PANCAKE",
  "AVOCADO",
  "BROCCOLI",
  "PINEAPPLE",
  "STRAWBERRY",
  "CROISSANT",
  "DUMPLING",
  "BURRITO",
  "LASAGNA",
];

const keyboard = document.querySelector(".keyboard");
const start = document.querySelector(".start");
const wordEl = document.querySelector(".word");
const head = document.querySelector(".head");
const torso = document.querySelector(".torso");
const leftHand = document.querySelector(".left-hand");
const rightHand = document.querySelector(".right-hand");
const leftLeg = document.querySelector(".left-leg");
const rightLeg = document.querySelector(".right-leg");
const eyes = document.querySelector(".eyes");
let word;

let gameOver = true;

let mistakes = 0;

alphabet.map((char) => {
  const element = document.createElement("button");

  element.textContent = char;

  keyboard.append(element);

  element.addEventListener("click", () => {
    if (gameOver == true) return;
    if (!word.includes(char.toUpperCase())) {
      mistakes++;
      handleMistake();
    }

    word.split("").map((c, i) => {
      if (c.toLowerCase() === char.toLowerCase()) {
        const spaces = Array.from(wordEl.querySelectorAll("p"));
        spaces[i].textContent = char;

        const remaining = spaces.filter((s) => !s.textContent);

        if (remaining.length == 0) {
          handleGameOver("success");
        }
      }
    });

    element.disabled = true;
  });
});

function randomWord() {
  const random = Math.floor(Math.random() * words.length);
  return words[random];
}

start.addEventListener("click", () => {
  gameOver = false;

  start.classList.add("hidden");

  head.classList.add("hidden");
  torso.classList.add("hidden");
  leftHand.classList.add("hidden");
  rightHand.classList.add("hidden");
  leftLeg.classList.add("hidden");
  rightLeg.classList.add("hidden");
  eyes.classList.add("hidden");

  word = randomWord();


  word.split("").map((char) => {
    const space = document.createElement("p");
    space.classList.add("letter");
    wordEl.append(space);
  });
});

function handleMistake() {
  if (mistakes > 0) {
    head.classList.remove("hidden");
  }
  if (mistakes > 1) {
    torso.classList.remove("hidden");
  }
  if (mistakes > 2) {
    leftHand.classList.remove("hidden");
  }
  if (mistakes > 3) {
    rightHand.classList.remove("hidden");
  }
  if (mistakes > 4) {
    leftLeg.classList.remove("hidden");
  }
  if (mistakes > 5) {
    rightLeg.classList.remove("hidden");
  }
  if (mistakes > 6) {
    eyes.classList.remove("hidden");
    handleGameOver("failed");
  }
}

function handleGameOver(state) {
  if (state === "success") {
    document.body.classList.add("won")
  } else {
    document.body.classList.add("lost")

  }
}
