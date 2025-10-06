// Dark Mode 
const icon = document.querySelector('.iconesun');  
icon.addEventListener('click', () => {
document.body.classList.toggle('dark-mode');  
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fa-solid fa-moon iconesun'; 
    } else {
        icon.className = 'fa-regular fa-sun iconesun';  
    }
});

// Total Character
function counttotalcharacter() {
    let spantotal = document.querySelector('.spantotal');
    let text = document.querySelector('.textinput').value;
    
    spantotal.textContent = text.length;
}

document.querySelector('.textinput').addEventListener('input', counttotalcharacter);

// Word Count
function countwords() {
  let text = document.querySelector('.textinput').value;
  text = text.trim();
  let words = text.split(' ');
  let realWords = words.filter(word => word != '');

  document.querySelector('.spanwords').textContent = realWords.length;
}

document.querySelector('.textinput').addEventListener('input', countwords);

//  sentence count
function countsentence() {
    let text = document.querySelector('.textinput').value.trim();
    let sentences = text.split(/[.!?]+/);
    sentences = sentences.filter(sentence => sentence.trim() !== '');
    document.querySelector('.spansentence').textContent = sentences.length;
}

document.querySelector('.textinput').addEventListener('input', countsentence);


// Exclude Spaces
function updatecharcount() {
    const text = document.querySelector('.textinput').value;
    const excludeSpace = document.querySelector('.excludespace').checked;

    const charcount = excludeSpace ? text.replace(/\s/g, '').length : text.length;

    document.querySelector('.spantotal').textContent = charcount;
}

document.querySelector('.textinput').addEventListener('input', updatecharcount);
document.querySelector('.excludespace').addEventListener('change', updatecharcount);

// Set Character Limit 

const characterLimitCheckbox = document.querySelector('.characterlimit');
const MAX_CHAR = 100;

function applycharacterlimit() {
    let textInput = document.querySelector('.textinput');
    if(characterLimitCheckbox.checked){
        textInput.value = textInput.value.slice(0, MAX_CHAR); 
        textInput.setAttribute('maxlength', MAX_CHAR); 
    } else {
        textInput.removeAttribute('maxlength');
    }
    updatecharcount();
    counttotalcharacter();
    countwords();
    countsentence();
}

document.querySelector('.textinput').addEventListener('input', applycharacterlimit);
characterLimitCheckbox.addEventListener('change', applycharacterlimit);
applycharacterlimit();

// Letter Density
const textInput = document.querySelector(".textinput");
const densityContainer = document.querySelector(".density-container");

textInput.addEventListener("input", () => {
  const text = textInput.value.toUpperCase().replace(/[^A-Z]/g, ""); 
  densityContainer.innerHTML = ""; 

  if (text.length === 0) return; 

  const counts = {};
  for (let char of text) {
    counts[char] = (counts[char] || 0) + 1;
  }

  const total = text.length;

  for (let char in counts) {
    const percent = Math.round((counts[char] / total) * 100);

    const bar = document.createElement("div");
    bar.classList.add("letter-bar");
    bar.textContent = `${char}: ${percent}%`;
    const color = `hsl(${percent * 1.2}, 80%, 60%)`;
    bar.style.backgroundColor = color;

    densityContainer.appendChild(bar);
  }
});

