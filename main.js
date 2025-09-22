// Select The Start Game Button
document.querySelector(".control-buttons span").onclick = function () {
    // Prompt Window To Ask For Name
    let yourName = prompt("Whats Your Name?");

    // If Name Is Empty
    if (yourName == null || yourName == "") {
        // Set Name To Unknown
        document.querySelector(".name span").innerHTML = "Unknown";

        // Name Is Not Empty
    } else {
        // Set Name To Your Name
        document.querySelector(".name span").innerHTML = yourName;
    }

    // Remove Splash Screen
    document.querySelector(".control-buttons").remove();
    // remove overflow hidden
    document.querySelector("body").style.overflow = "auto";

    // add music with start game
    const music1 = document.getElementById("basic-1");
    const music2 = document.getElementById("basic-2");
    music1.play();
    music1.onended = () => {
        if (music2) {
            music2.play();
        }
    };
    // timer to end game
    timerToEnd();
};
// timer to end game
let interval;
function timerToEnd() {
    let timer = document.querySelector(".timer");
    let totalSeconds = 120;
    interval = setInterval(() => {
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        timer.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        if (totalSeconds <= 10) {
            timer.style.color = "red";
        }
        if (totalSeconds <= 0) {
            clearInterval(interval);
            endGame();
        }
        totalSeconds--;
    }, 1000);
}

function endGame() {
    // show popup
    document.querySelector('.timeout-popup').style.display = 'flex';
    blocksContainer.classList.add("no-clicking");
    // play sound to fail
    document.querySelector("#timeOut").play()
}

// Effect Duration
let duration = 1000;

// Select Blocks Container
let blocksContainer = document.querySelector(".memory-game-blocks");

// Create Array From Game Blocks
let blocks = Array.from(blocksContainer.children);

// Create Range Of Keys
// let orderRange = [...Array(blocks.length).keys()];

let orderRange = Array.from(Array(blocks.length).keys());

// console.log(orderRange);
shuffle(orderRange);
// console.log(orderRange);

// Add Order Css Property To Game Blocks
blocks.forEach((block, index) => {
    // Add CSS Order Property
    block.style.order = orderRange[index];

    // Add Click Event
    block.addEventListener("click", function () {
        // Trigger The Flip Block Function
        flipBlock(block);
    });
});

// Flip Block Function
function flipBlock(selectedBlock) {
    // Add Class is-flipped
    selectedBlock.classList.add("is-flipped");

    // Collect All Flipped Cards
    let allFlippedBlocks = blocks.filter((flippedBlock) =>
        flippedBlock.classList.contains("is-flipped")
    );

    // If Theres Two Selected Blocks
    if (allFlippedBlocks.length === 2) {
        // console.log('Two Flipped Blocks Selected');

        // Stop Clicking Function
        stopClicking();

        // Check Matched Block Function
        checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1]);
    }
}

// Stop Clicking Function
function stopClicking() {
    // Add Class No Clicking on Main Container
    blocksContainer.classList.add("no-clicking");

    // Wait Duration
    setTimeout(() => {
        // Remove Class No Clicking After The Duration
        blocksContainer.classList.remove("no-clicking");
    }, duration);
}

// Check Matched Block
function checkMatchedBlocks(firstBlock, secondBlock) {
    let triesElement = document.querySelector(".tries span");

    if (firstBlock.dataset.technology === secondBlock.dataset.technology) {
        firstBlock.classList.remove("is-flipped");
        secondBlock.classList.remove("is-flipped");

        firstBlock.classList.add("has-match");
        secondBlock.classList.add("has-match");

        document.getElementById("success").play();

        if (blocks.every(block => block.classList.contains('has-match'))) {
            // stop timer 
            clearInterval(interval);
            // show popup
            document.querySelector(".congrats-popup").style.display = "flex";
            blocksContainer.classList.add("no-clicking");
        }

    } else {
        triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;

        setTimeout(() => {
            firstBlock.classList.remove("is-flipped");
            secondBlock.classList.remove("is-flipped");
        }, duration);

        document.getElementById("fail").play();
    }
}

// Shuffle Function
function shuffle(array) {
    // Settings Vars
    let current = array.length,
        temp,
        random;

    while (current > 0) {
        // Get Random Number
        random = Math.floor(Math.random() * current);

        // Decrease Length By One
        current--;

        // [1] Save Current Element in Stash
        temp = array[current];

        // [2] Current Element = Random Element
        array[current] = array[random];

        // [3] Random Element = Get Element From Stash
        array[random] = temp;
    }
    return array;
}
// Add Year to footer 
let year = document.querySelector(".footer span.year");
year.innerHTML = new Date().getFullYear();

// Current Array [9, 2, 10, 4, 5, 6, 7, 3, 1, 8]
/*
  [1] Save Current Element in Stash
  [2] Current Element = Random Element
  [3] Random Element = Get Element From Stash
*/
