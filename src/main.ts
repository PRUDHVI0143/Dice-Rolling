import './style.css';

// Setup HTML structure inside the Vite app container
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="app-container">
      <div class="header">
          <h1>WOODEN DICE</h1>
          <p>Roll the dice to get a random number</p>
      </div>
      
      <div class="dice-wrapper">
          ${createDiceHTML('dice1')}
      </div>

      <div class="controls">
          <button id="roll-btn" class="roll-btn">
              <span>ROLL DICE</span>
          </button>
          <div class="result-text" id="result-text">Ready to Roll!</div>
      </div>
  </div>
`;

// Helper to generate the dice faces HTML
function createDiceHTML(id: string): string {
    return `
      <div class="dice" id="${id}">
          <div class="face front">
              <div class="dot center"></div>
          </div>
          <div class="face bottom">
              <div class="dot top-left"></div>
              <div class="dot bottom-right"></div>
          </div>
          <div class="face right">
              <div class="dot top-left"></div>
              <div class="dot center"></div>
              <div class="dot bottom-right"></div>
          </div>
          <div class="face left">
              <div class="dot top-left"></div>
              <div class="dot bottom-left"></div>
              <div class="dot top-right"></div>
              <div class="dot bottom-right"></div>
          </div>
          <div class="face top">
              <div class="dot top-left"></div>
              <div class="dot bottom-left"></div>
              <div class="dot center"></div>
              <div class="dot top-right"></div>
              <div class="dot bottom-right"></div>
          </div>
          <div class="face back">
              <div class="dot top-left"></div>
              <div class="dot center-left"></div>
              <div class="dot bottom-left"></div>
              <div class="dot top-right"></div>
              <div class="dot center-right"></div>
              <div class="dot bottom-right"></div>
          </div>
      </div>
    `;
}

// Logic variables with explicit typing
const dice1 = document.getElementById('dice1') as HTMLDivElement;
const rollBtn = document.getElementById('roll-btn') as HTMLButtonElement;
const resultText = document.getElementById('result-text') as HTMLDivElement;

let isRolling: boolean = false;
let accumulated1 = { x: 0, y: 0 };

type Rotation = { x: number; y: number };

const getTargetRotation = (roll: number): Rotation => {
    switch(roll) {
        case 1: return { x: 0, y: 0 };
        case 2: return { x: 90, y: 0 };
        case 3: return { x: 0, y: 270 };
        case 4: return { x: 0, y: 90 };
        case 5: return { x: 270, y: 0 };
        case 6: return { x: 0, y: 180 };
        default: return { x: 0, y: 0 };
    }
};

const rollDice = (): void => {
    if (isRolling) return;
    isRolling = true;
    
    rollBtn.disabled = true;
    resultText.textContent = "Rolling...";
    resultText.classList.remove('pulse-anim');

    // Generate random numbers (1-6)
    const val1 = Math.floor(Math.random() * 6) + 1;

    const target1 = getTargetRotation(val1);

    // Calculate new rotation by adding 4 full spins (1440deg)
    const dx1 = target1.x - (accumulated1.x % 360);
    const dy1 = target1.y - (accumulated1.y % 360);
    accumulated1.x += 1440 + dx1;
    accumulated1.y += 1440 + dy1;

    // Apply transformations
    dice1.style.transform = `rotateX(${accumulated1.x}deg) rotateY(${accumulated1.y}deg)`;

    // Wait for the CSS transition to complete
    setTimeout(() => {
        resultText.textContent = `You rolled a ${val1}!`;
        
        // Trigger pulse animation
        resultText.classList.remove('pulse-anim');
        void resultText.offsetWidth; // Force reflow
        resultText.classList.add('pulse-anim');

        isRolling = false;
        rollBtn.disabled = false;
    }, 1500); // 1.5s matches CSS transition duration
};

rollBtn.addEventListener('click', rollDice);
