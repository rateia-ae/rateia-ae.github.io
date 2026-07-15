function addRow() {
  const tbody = document.querySelector("#main-table tbody");

  tbody.insertAdjacentHTML(
    "beforeend",
    `
        <tr>
            <td><input placeholder="Nome do item"></td>
            <td><input type="number" step="0.01" value="1"></td>
            <td><input type="number" value="1"></td>
            <td><button class="remove" onclick="removeRow(this)">✕</button></td>
        </tr>
    `,
  );
}

function removeRow(action) {
  const rows = document.querySelectorAll("#main-table tbody tr");

  if (rows.length === 1) return;

  action.closest("tr").remove();
}

function calculate() {
  const fare = Number(document.getElementById("fare").value);

  if (!fare || fare <= 0) {
    alert("Informe um valor válido para o rateio.");

    return;
  }

  const rows = document.querySelectorAll("#main-table tbody tr");

  const items = [];

  let totalPoints = 0;

  rows.forEach((linha) => {
    const name = linha.cells[0].querySelector("input").value || "Sem name";
    const weight = Number(linha.cells[1].querySelector("input").value);
    const quantity = Number(linha.cells[2].querySelector("input").value);
    const points = weight * quantity;

    totalPoints += points;

    items.push({
      name,
      weight,
      quantity,
      points,
    });
  });

  const costPerPoint = fare / totalPoints;

  let sumCategories = 0;

  items.forEach((item) => {
    item.costPerPerson = Number((item.weight * costPerPoint).toFixed(2));
    item.totalPerCategory = Number(
      (item.costPerPerson * item.quantity).toFixed(2),
    );

    sumCategories += item.totalPerCategory;
  });

  const diff = Number((fare - sumCategories).toFixed(2));

  if (Math.abs(diff) >= 0.01) {
    const lastItem = items[items.length - 1];

    lastItem.totalPerCategory = Number(
      (lastItem.totalPerCategory + diff).toFixed(2),
    );
    lastItem.costPerPerson = Number(
      (lastItem.totalPerCategory / lastItem.quantity).toFixed(2),
    );
  }

  document.getElementById("info").innerHTML = `
        <strong>Total de pontos:</strong> ${totalPoints.toFixed(2)}<br>
        <strong>Valor de cada ponto:</strong> R$ ${costPerPoint.toFixed(4)}
    `;

  const tbodyResult = document.querySelector("#result-table tbody");

  tbodyResult.innerHTML = "";

  let total = 0;

  items.forEach((item) => {
    total += item.totalPerCategory;

    tbodyResult.insertAdjacentHTML(
      "beforeend",
      `
            <tr>
                <td>${item.name}</td>
                <td>${item.weight}</td>
                <td>${item.quantity}</td>
                <td>${item.points.toFixed(2)}</td>
                <td>R$ ${item.costPerPerson.toFixed(2)}</td>
                <td>R$ ${item.totalPerCategory.toFixed(2)}</td>
            </tr>
        `,
    );
  });

  document.getElementById("result-table").style.display = "table";

  document.getElementById("final-sum").innerText = `R$ ${total.toFixed(2)}`;
}
