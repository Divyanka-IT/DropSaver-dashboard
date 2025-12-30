let chart;

function calculate() {
  const roInput = Number(document.getElementById("roInput").value);

  // Assumptions
  const drinkingWater = roInput / 3;
  const wasteWater = roInput - drinkingWater;

  const reusedWater = wasteWater * 0.85;
  const monthlySaved = reusedWater * 30;

  // Update cards
  document.getElementById("drinkWater").innerText = drinkingWater.toFixed(1);
  document.getElementById("wasteWater").innerText = wasteWater.toFixed(1);
  document.getElementById("reuseWater").innerText = reusedWater.toFixed(1);
  document.getElementById("monthlySaved").innerText = monthlySaved.toFixed(0);

  updateImpact(reusedWater);
  updateChart(drinkingWater, wasteWater, reusedWater);
}

function updateImpact(reusedWater) {
  // Realistic assumptions for impact
  const carbonSaved = (reusedWater * 0.001).toFixed(2); // kg CO2
  const moneySaved = Math.round(reusedWater * 30 * 0.05); // ₹

  document.getElementById("impactWater").innerText = reusedWater.toFixed(1);
  document.getElementById("impactCarbon").innerText = carbonSaved;
  document.getElementById("impactMoney").innerText = moneySaved;
}

function updateChart(drink, waste, reuse) {
  const ctx = document.getElementById("waterChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Drinking Water", "Waste Water", "Reused Water"],
      datasets: [{
        label: "Liters per Day",
        data: [drink, waste, reuse],
        backgroundColor: ["#4cc9f0", "#ffb703", "#80ed99"]
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// Auto-run on load
calculate();
