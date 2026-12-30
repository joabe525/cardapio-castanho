/* CARDÁPIO DO CATAMARÃ: edite aqui os itens e preços.
   Este arquivo é separado do cardápio do restaurante. O QR code não muda quando você edita. */
const CARDAPIO = [
  { id: "petiscos", titulo: "Petiscos", itens: [
    { n: "Caldo de peixe", p: 17 }, { n: "Caldo de feijão", p: 17 },
    { n: "Espetinho de frango", p: 25 }, { n: "Espetinho de contra-filé", p: 25 }, { n: "Espetinho de alcatra", p: 25 },
  ]},
  { id: "drinks", titulo: "Drinks", fotos: [["vibrante", "Gin Vibrante"], ["frutarosca", "Frutarosca"], ["caipirinha", "Caipirinha de limão"]], itens: [
    { sub: "Drinks autorais" }, { n: "Gin Vibrante", p: 38 },
    { sub: "Frutarosca", d: "Morango, abacaxi ou kiwi." },
    { n: "Absolut", p: 34 }, { n: "Vodka nacional", p: 28 }, { n: "Cachaça", p: 23 }, { n: "Sem álcool", p: 20 }, { n: "Caraçuípe", p: 34 },
    { sub: "Caipirinhas" }, { n: "Caipirinha de limão", p: 20 }, { n: "Caipirinha de limão com Caraçuípe", p: 25 },
    { sub: "Caipirosca" }, { n: "Nacional", p: 23 }, { n: "Especial", p: 28 },
  ]},
  { id: "bebidas", titulo: "Bebidas", itens: [
    { sub: "Não alcoólicas" },
    { n: "Água mineral sem gás", p: 5 }, { n: "Água mineral com gás", p: 6 }, { n: "Água de coco", p: 8 }, { n: "Refrigerante", p: 8 }, { n: "Energético", p: 18 },
    { sub: "Cervejas" },
    { n: "Heineken Long Neck", p: 15 }, { n: "Heineken Zero", p: 15 }, { n: "Corona Long Neck", p: 15 }, { n: "Corona Zero", p: 15 }, { n: "Stella Artois", p: 15 }, { n: "Stella Artois sem glúten", p: 15 }, { n: "Budweiser", p: 15 },
    { sub: "Destilados (dose)" },
    { n: "Red Label", p: 16 }, { n: "Vodka nacional", p: 10 }, { n: "Gin nacional", p: 12 }, { n: "Caraçuípe", p: 15 },
    { sub: "Espumantes" }, { n: "Rio Sol Moscatel", p: 99 }, { n: "Rio Sol Brut Rosé", p: 99 },
  ]},
  { id: "diversos", titulo: "Diversos", itens: [
    { n: "Ruffles", p: 6 }, { n: "Mentos", p: 4 }, { n: "Halls", p: 3 }, { n: "Trident", p: 4 }, { n: "Snickers", p: 6 }, { n: "Kit Kat", p: 6 }, { n: "Geladinho gourmet", p: 6 }, { n: "Fini", p: 2 }, { n: "Sonho de Valsa", p: 4 },
  ]},
];
