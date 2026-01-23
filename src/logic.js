let items = [];
let id = 1;

function crearItem(nombre, stock) {
  if (stock < 0) {
    throw new Error("Stock no puede ser negativo");
  }
  const item = { id: id++, nombre, stock };
  items.push(item);
  return item;
}

function listarItems() {
  return items;
}

function eliminarItem(idItem) {
  items = items.filter(i => i.id !== idItem);
}

module.exports = {
  crearItem,
  listarItems,
  eliminarItem
};
