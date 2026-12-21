let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

console.log(`${"QTY".padEnd(8)}${"ITEM".padEnd(20)}TOTAL`);

let totalPence = 0;

order.forEach(({ itemName, quantity, unitPricePence }) => {
  const formattedItemName = itemName
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
  const itemTotalPence = quantity * unitPricePence;

  totalPence += itemTotalPence;
  console.log(
    `${String(quantity).padEnd(8)}${formattedItemName.padEnd(20)}${(
      itemTotalPence / 100
    ).toFixed(2)}`
  );
});

console.log(`\nTotal: ${(totalPence / 100).toFixed(2)}`);
