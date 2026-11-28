

// ATTENDPo - DFA IMPLEMENTATION dk how js works but this is a good start


// DFA TRANSITION TABLE
const transitions = {
    q0: {
        P: "q0",
        A: "q1",
        L: "q0"
    },

    q1: {
        P: "q0",
        A: "q2",
        L: "q0"
    },

    q2: {
        P: "q0",
        A: "q3",
        L: "q0"
    },

    q3: {
        P: "q3",
        A: "q3",
        L: "q3"
    }
};

// DFA CONFIGURATION
const initialState = "q0";

const acceptingStates = ["q0", "q1", "q2"];

const alphabet = ["P", "A", "L"];

// GET HTML ELEMENTS
const attendanceInput = document.getElementById("attendanceInput");
const checkButton = document.getElementById("checkButton");
const resetButton = document.getElementById("resetButton");
const diagramToggle = document.getElementById("diagramToggle");
const diagramContent = document.getElementById("diagramContent");

const resultDisplay = document.getElementById("result");
const transitionHistory = document.getElementById("transitionHistory");



// DFA SIMULATION FUNCTION


function runDFA() {

    // Read and format the input
    const input = attendanceInput.value
        .toUpperCase()
        .replace(/\s+/g, "");

    // Clear previous output
    resultDisplay.className = "";
    transitionHistory.innerHTML = "";

    // Check if input is empty
    if (input.length === 0) {
        showError("Please enter an attendance sequence.");
        return;
    }

    // Validate input symbols
    for (const symbol of input) {

        if (!alphabet.includes(symbol)) {
            showError(
                `Invalid symbol "${symbol}". Use only P, A, and L.`
            );
            return;
        }
    }

    // Start the DFA
    let currentState = initialState;

    let historyHTML = `
        <div class="transition-item">
            <strong>Start:</strong>
            Initial State = ${currentState}
        </div>
    `;

    // Process each input symbol
    for (let i = 0; i < input.length; i++) {

        const symbol = input[i];

        const previousState = currentState;

        // Apply the DFA transition function
        currentState = transitions[currentState][symbol];

        // Record the transition
        const isRejecting = currentState === "q3";

        historyHTML += `
            <div class="transition-item ${
                isRejecting ? "reject-transition" : ""
            }">

                <strong>Step ${i + 1}</strong><br>

                Input Symbol: ${symbol}<br>

                Transition:
                ${previousState} → ${currentState}<br>

                ${
                    isRejecting
                    ? "Three consecutive absences detected."
                    : "Transition completed successfully."
                }

            </div>
        `;
    }

    // Display transition history
    transitionHistory.innerHTML = historyHTML;

    // Check final state
    if (acceptingStates.includes(currentState)) {

        resultDisplay.textContent =
            `ACCEPTED! Final State: ${currentState}. ` +
            "The attendance sequence follows the rule.";

        resultDisplay.className = "accepted";

    } else {

        resultDisplay.textContent =
            `REJECTED! Final State: ${currentState}. ` +
            "The attendance sequence contains three or more " +
            "consecutive absences.";

        resultDisplay.className = "rejected";
    }
}



// ERROR MESSAGE FUNCTION


function showError(message) {

    resultDisplay.textContent = message;
    resultDisplay.className = "error";

    transitionHistory.innerHTML =
        "<p>Simulation was not performed.</p>";
}



// RESET

function resetSimulator() {

    attendanceInput.value = "";

    resultDisplay.textContent =
        "Your result will appear here.";

    resultDisplay.className = "";

    transitionHistory.innerHTML =
        "<p>Run the simulator to see the state transitions.</p>";
}



// BUTTON EVENTS,  what happens when the button is clicked


checkButton.addEventListener("click", runDFA);

resetButton.addEventListener("click", resetSimulator);

diagramToggle.addEventListener("click", () => {
    const isExpanded = diagramToggle.getAttribute("aria-expanded") === "true";

    diagramToggle.setAttribute("aria-expanded", String(!isExpanded));
    diagramToggle.textContent = isExpanded
        ? "Show DFA Diagram"
        : "Hide DFA Diagram";
    diagramContent.hidden = isExpanded;
});
