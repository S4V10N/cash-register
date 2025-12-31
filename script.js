let price = 3.26;

let cid = [
    ["PENNY", 1.01],
    ["NICKEL", 2.05],
    ["DIME", 3.1],
    ["QUARTER", 4.25],
    ["ONE", 90],
    ["FIVE", 55],
    ["TEN", 20],
    ["TWENTY", 60],
    ["ONE HUNDRED", 100],
];

const cashInput = document.getElementById("cash");
const purchaseBtn = document.getElementById("purchase-btn");
const changeDue = document.getElementById("change-due");

const currencyUnits = {
    PENNY: 0.01,
    NICKEL: 0.05,
    DIME: 0.1,
    QUARTER: 0.25,
    ONE: 1,
    FIVE: 5,
    TEN: 10,
    TWENTY: 20,
    "ONE HUNDRED": 100,
};

purchaseBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const cash = Number(cashInput.value);
    let change = Number((cash - price).toFixed(2));

    if (cash < price) {
        alert("Customer does not have enough money to purchase the item");
        return;
    }

    if (cash === price) {
        changeDue.innerHTML = "No change due - customer paid with exact cash";
        return;
    }

    const totalCID = Number(
        cid.reduce((sum, curr) => sum + curr[1], 0).toFixed(2)
    );

    if (totalCID < change) {
        changeDue.innerHTML = "Status: INSUFFICIENT_FUNDS";
        return;
    }

    let remainingChange = change;
    let changeArr = [];

    const reversedCID = [...cid].reverse();

    for (let [unit, amount] of reversedCID) {
        let unitValue = currencyUnits[unit];
        let used = 0;

        while (remainingChange >= unitValue && amount > 0) {
            remainingChange = Number((remainingChange - unitValue).toFixed(2));
            amount = Number((amount - unitValue).toFixed(2));
            used += unitValue;
        }

        if (used > 0) {
            changeArr.push([unit, used]);
        }
    }

    if (remainingChange > 0) {
        changeDue.innerHTML = "Status: INSUFFICIENT_FUNDS";
        return;
    }

    // CLOSED
    if (totalCID === change) {
        let output = "Status: CLOSED<br>";

        changeArr.forEach(([unit, amount]) => {
            output += `${unit}: $${amount}<br>`;
        });

        changeDue.innerHTML = output;
        return;
    }

    // OPEN
    let output = "Status: OPEN<br>";

    changeArr.forEach(([unit, amount]) => {
        output += `${unit}: $${amount}<br>`;
    });

    changeDue.innerHTML = output;
});
