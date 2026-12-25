// ---------- State (replaces the attributes inside BankAccount.__init__) ----------
const account = { created: false, name: "", balance: 0 };
let currentAction = null; // "deposit" | "withdraw" | null

const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

// ---------- Console output (like print) ----------
function log(text, type = "normal") {
const line = document.createElement("div");
line.className = "log-line " + type;
line.textContent = text;
const box = $("log");
box.appendChild(line);
box.scrollTop = box.scrollHeight;
}

function initialLog() {
log("-----------Account Creation-----------", "head");
}

// ---------- createAccount(): __init__ + validations ----------
function createAccount(event) {
event.preventDefault();
const name = $("nameInput").value.trim();
const raw = $("depositInput").value.trim();
const deposit = Number(raw);
const err = $("createError");
err.textContent = "";

if (!name) {
    err.textContent = "Please enter your name to open an account.";
    return;
}
if (raw === "" || !Number.isInteger(deposit) || deposit < 1000) {
    err.textContent = "Initial deposit must be a whole number of at least ₹1,000.";
    return;
}

account.created = true;
account.name = name;
account.balance = deposit;

log(`Congratulation ${account.name} your account has created Successfully with balance ${money(account.balance)}`, "ok");
log("Press button according to your operation", "dim");
log("Press 1 for Deposit", "dim");
log("Press 2 for Withdraw", "dim");
log("Press 3 for Display", "dim");

$("createPanel").hidden = true;
$("accountPanel").hidden = false;
$("resetBtn").hidden = false;
$("holderName").textContent = account.name;
updateBalance();
$("optionInput").value = "";
}

function updateBalance() {
$("balanceValue").textContent = money(account.balance);
}

// ---------- handleMenu(): mirrors "match btn" ----------
function handleMenu(btn) {
$("actionError").textContent = "";
switch (Number(btn)) {
    case 1:
    openAmountPanel("deposit");
    break;
    case 2:
    openAmountPanel("withdraw");
    break;
    case 3:
    Display(); // case 3: bank.Display()
    break;
    default:
    // case _: print("Abe yar tu thoda se andha hai kya sahi button daba na")
    log("Abe yar tu thoda se andha hai kya sahi button daba na", "err");
}
}

function runManualOption() {
const raw = $("optionInput").value.trim();
$("optionInput").value = "";
if (raw === "") {
    log("Abe yar tu thoda se andha hai kya sahi button daba na", "err");
    return;
}
handleMenu(Number(raw));
}

// ---------- Deposit / Withdraw input panel ----------
function openAmountPanel(action) {
currentAction = action;
$("actionPanel").hidden = false;
$("amountForm").hidden = false;
$("displayResult").hidden = true;
$("amountInput").value = "";
$("actionError").textContent = "";

if (action === "deposit") {
    $("actionTitle").textContent = "Deposit Money";
    $("amountLabel").textContent = "Deposit amount (₹)";
    $("actionSubmit").textContent = "Deposit";
    log("-------------Deposit Section-----------", "head");
} else {
    $("actionTitle").textContent = "Withdraw Money";
    $("amountLabel").textContent = "Withdraw amount (₹)";
    $("actionSubmit").textContent = "Withdraw";
    log("--------------Withdrawl Section-----------", "head");
}
$("amountInput").focus();
}

// ---------- Deposit() and Withdrawl() logic ----------
function submitAmount() {
const raw = $("amountInput").value.trim();
const amount = Number(raw);
const err = $("actionError");
err.textContent = "";

if (raw === "" || !Number.isInteger(amount) || amount <= 0) {
    err.textContent = "Enter a valid whole amount greater than 0.";
    return;
}

if (currentAction === "deposit") {
    // Deposit()
    account.balance += amount;
    updateBalance();
    log(`You deposited ${money(amount)} now your value has been updated`, "ok");
    log(`your current balance is ${money(account.balance)}`, "ok");
    closeActionPanel();
    return;
}

if (currentAction === "withdraw") {
    // Withdrawl()
    if (amount > account.balance) {
    log("Aukat mai raheke search kar", "err");
    err.textContent = "Insufficient balance — try a smaller amount.";
    return;
    }
    account.balance -= amount;
    updateBalance();
    log(`You withdraw the amount ${money(amount)} and updated balance is ${money(account.balance)}`, "ok");
    closeActionPanel();
}
}

// ---------- Display() ----------
function Display() {
$("actionPanel").hidden = false;
$("amountForm").hidden = true;
$("displayResult").hidden = false;
$("actionTitle").textContent = "Account Balance";
$("displayText").textContent = `Your balance is ${money(account.balance)}`;
log(`Your balance is ${money(account.balance)}`, "info");
}

function closeActionPanel() {
currentAction = null;
$("actionPanel").hidden = true;
$("amountInput").value = "";
$("actionError").textContent = "";
}

// ---------- Reset demo ----------
function resetDemo() {
account.created = false;
account.name = "";
account.balance = 0;
currentAction = null;

$("createForm").reset();
$("createError").textContent = "";
$("createPanel").hidden = false;
$("accountPanel").hidden = true;
$("actionPanel").hidden = true;
$("resetBtn").hidden = true;
$("optionInput").value = "";
$("log").innerHTML = "";
initialLog();
}

// ---------- Event listeners ----------
$("createForm").addEventListener("submit", createAccount);

document.querySelectorAll(".menu-buttons button").forEach((btn) => {
btn.addEventListener("click", () => handleMenu(btn.dataset.action));
});

$("optionBtn").addEventListener("click", runManualOption);
$("optionInput").addEventListener("keydown", (e) => {
if (e.key === "Enter") runManualOption();
});

$("actionSubmit").addEventListener("click", submitAmount);
$("amountInput").addEventListener("keydown", (e) => {
if (e.key === "Enter") submitAmount();
});
$("actionCancel").addEventListener("click", closeActionPanel);
$("displayBack").addEventListener("click", closeActionPanel);

$("clearLogBtn").addEventListener("click", () => { $("log").innerHTML = ""; });
$("resetBtn").addEventListener("click", resetDemo);

// Start
initialLog();