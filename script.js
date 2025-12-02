// Initialize Display
const display = document.getElementById("display")
let currentInput = ""
let previousValue = ""
let operation = null
let shouldResetDisplay = false

// Number Button Event Listeners
document.querySelectorAll("[data-number]").forEach((button) => {
  button.addEventListener("click", () => {
    const number = button.getAttribute("data-number")
    if (shouldResetDisplay) {
      currentInput = number
      shouldResetDisplay = false
    } else {
      if (number === "." && currentInput.includes(".")) return
      currentInput += number
    }
    updateDisplay()
  })
})

// Operator Button Event Listeners
document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => {
    const op = button.getAttribute("data-operator")
    handleOperator(op)
  })
})

// Scientific Function Event Listeners
document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.getAttribute("data-action")
    handleScientific(action)
  })
})

// Clear Button
document.getElementById("clear").addEventListener("click", () => {
  currentInput = ""
  previousValue = ""
  operation = null
  shouldResetDisplay = false
  updateDisplay()
})

// Delete Button
document.getElementById("delete").addEventListener("click", () => {
  currentInput = currentInput.toString().slice(0, -1)
  updateDisplay()
})

// Equals Button
document.getElementById("equals").addEventListener("click", calculate)

function handleOperator(op) {
  if (currentInput === "" && previousValue === "") return
  if (currentInput !== "") {
    if (previousValue !== "" && operation) {
      calculate()
    }
    previousValue = currentInput
    currentInput = ""
  }
  operation = op
  shouldResetDisplay = true
}

function handleScientific(action) {
  if (currentInput === "") return

  const value = Number.parseFloat(currentInput)
  let result

  switch (action) {
    case "sin":
      result = Math.sin((value * Math.PI) / 180)
      break
    case "cos":
      result = Math.cos((value * Math.PI) / 180)
      break
    case "tan":
      result = Math.tan((value * Math.PI) / 180)
      break
    case "log":
      result = Math.log10(value)
      break
    case "ln":
      result = Math.log(value)
      break
    case "sqrt":
      result = Math.sqrt(value)
      break
    case "pi":
      currentInput = Math.PI.toString()
      updateDisplay()
      return
    case "reciprocal":
      result = 1 / value
      break
  }

  currentInput = result.toFixed(8).replace(/\.?0+$/, "")
  updateDisplay()
  shouldResetDisplay = true
}

function calculate() {
  if (previousValue === "" || currentInput === "" || !operation) return

  const prev = Number.parseFloat(previousValue)
  const current = Number.parseFloat(currentInput)
  let result

  switch (operation) {
    case "+":
      result = prev + current
      break
    case "-":
      result = prev - current
      break
    case "*":
      result = prev * current
      break
    case "/":
      result = current !== 0 ? prev / current : 0
      break
    case "^":
      result = Math.pow(prev, current)
      break
    case "%":
      result = prev % current
      break
    default:
      return
  }

  currentInput = result.toString()
  previousValue = ""
  operation = null
  shouldResetDisplay = true
  updateDisplay()
}

function updateDisplay() {
  display.value = currentInput || "0"
}

// Create Floating Hearts
function createFloatingHearts() {
  const heartsContainer = document.querySelector(".floating-hearts")
  const heartSymbols = ["♥", "💕", "💗", "💖", "💝"]

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div")
    heart.className = "heart"
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)]
    heart.style.left = Math.random() * 100 + "%"
    heart.style.animationDelay = Math.random() * 8 + "s"
    heart.style.animationDuration = 6 + Math.random() * 4 + "s"
    heartsContainer.appendChild(heart)
  }
}

// Create Twinkling Stars
function createStars() {
  const starsContainer = document.querySelector(".stars")
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("div")
    star.className = "star"
    star.style.left = Math.random() * 100 + "%"
    star.style.top = Math.random() * 100 + "%"
    star.style.animationDelay = Math.random() * 3 + "s"
    starsContainer.appendChild(star)
  }
}

// Initialize on Page Load
window.addEventListener("load", () => {
  createFloatingHearts()
  createStars()
  updateDisplay()
})
