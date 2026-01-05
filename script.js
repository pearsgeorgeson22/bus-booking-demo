// State Management
const bookingState = {
  step: 1,
  from: "",
  to: "",
  routeName: "",
  pricePerSeat: 0,
  selectedSeats: [],
}

// Initialize Bus Grid
const busGrid = document.getElementById("bus-grid")
const seatLabels = ["A", "B", "C", "D", "E", "F", "G", "H"]

function initBusLayout() {
  busGrid.innerHTML = ""
  for (let row = 0; row < 6; row++) {
    for (let col = 1; col <= 4; col++) {
      // Add aisle spacer
      if (col === 3) {
        const spacer = document.createElement("div")
        spacer.className = "w-4"
        busGrid.appendChild(spacer)
      }

      const seatId = `${seatLabels[row]}${col}`
      const isBooked = Math.random() < 0.2 // Randomly book some seats

      const seat = document.createElement("div")
      seat.className = `seat ${isBooked ? "booked" : ""}`
      seat.textContent = seatId
      seat.dataset.id = seatId

      if (!isBooked) {
        seat.addEventListener("click", () => toggleSeat(seatId))
      }

      busGrid.appendChild(seat)
    }
  }
}

// UI Navigation
function updateStepUI() {
  // Update dots
  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById(`dot-${i}`)
    if (i < bookingState.step) {
      dot.className = "step-dot done"
    } else if (i === bookingState.step) {
      dot.className = "step-dot active"
    } else {
      dot.className = "step-dot"
    }
  }

  // Hide all sections
  document.querySelectorAll("section").forEach((s) => s.classList.add("hidden"))

  // Show current section
  const sections = ["search-section", "seat-section", "payment-section", "ticket-section"]
  document.getElementById(sections[bookingState.step - 1]).classList.remove("hidden")
}

function searchRoutes() {
  const from = document.getElementById("from-city").value
  const to = document.getElementById("to-city").value

  if (!from || !to) {
    alert("Please enter both departure and arrival cities")
    return
  }

  bookingState.from = from
  bookingState.to = to
  document.getElementById("route-results").classList.remove("hidden")
  document.getElementById("route-results").classList.add("animate-in")
}

function selectRoute(name, priceStr) {
  bookingState.routeName = name
  bookingState.pricePerSeat = Number.parseFloat(priceStr.replace("$", ""))
  bookingState.step = 2

  document.getElementById("display-route").textContent = name
  initBusLayout()
  updateStepUI()
}

function toggleSeat(id) {
  const index = bookingState.selectedSeats.indexOf(id)
  if (index > -1) {
    bookingState.selectedSeats.splice(index, 1)
  } else {
    bookingState.selectedSeats.push(id)
  }

  updateSeatSelectionUI()
}

function updateSeatSelectionUI() {
  // Update seat visual state
  document.querySelectorAll(".seat").forEach((s) => {
    if (bookingState.selectedSeats.includes(s.dataset.id)) {
      s.classList.add("selected")
    } else {
      s.classList.remove("selected")
    }
  })

  // Update labels and price
  const listEl = document.getElementById("selected-seats-list")
  const totalEl = document.getElementById("total-price")
  const payBtn = document.getElementById("pay-btn")

  if (bookingState.selectedSeats.length > 0) {
    listEl.textContent = bookingState.selectedSeats.join(", ")
    const total = bookingState.selectedSeats.length * bookingState.pricePerSeat
    totalEl.textContent = `$${total.toFixed(2)}`
    payBtn.disabled = false
  } else {
    listEl.textContent = "-"
    totalEl.textContent = "$0.00"
    payBtn.disabled = true
  }
}

function goToPayment() {
  bookingState.step = 3
  const total = bookingState.selectedSeats.length * bookingState.pricePerSeat
  document.getElementById("final-total").textContent = `$${total.toFixed(2)}`
  updateStepUI()
}

function generateTicket() {
  bookingState.step = 4

  // Fill ticket data
  document.getElementById("ticket-from").textContent = bookingState.from.substring(0, 3).toUpperCase()
  document.getElementById("ticket-to").textContent = bookingState.to.substring(0, 3).toUpperCase()
  document.getElementById("ticket-seats").textContent = bookingState.selectedSeats.join(", ")

  updateStepUI()
}

function goBack(target) {
  if (target === "search") bookingState.step = 1
  if (target === "seat") bookingState.step = 2
  updateStepUI()
}

// Initial Call
updateStepUI()
