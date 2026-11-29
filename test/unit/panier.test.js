const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier - verifierQuantite", () => {
  const stock = 12;

  it("TC01 - refuse une quantité de 0", () => {
    expect(() => verifierQuantite(0, stock)).to.throw(
      RangeError,
      "La quantité doit être un entier positif",
    );
  });

  it("TC02 - accepte une quantité de 1", () => {
    expect(() => verifierQuantite(1, stock)).to.not.throw();
  });

  it("TC03 - accepte une quantité de 12", () => {
    expect(() => verifierQuantite(12, stock)).to.not.throw();
  });

  it("TC04 - refuse une quantité de 13", () => {
    expect(() => verifierQuantite(13, stock)).to.throw(
      RangeError,
      "Stock insuffisant",
    );
  });
});

describe("Panier - calculerTotal", () => {
  let lignes;

  beforeEach(() => {
    lignes = [{ price: 250, quantity: 2 }];
  });

  // Test initial fourni par le professeur
  it("applique RAMADAN20 (-20 %)", () => {
    const total = calculerTotal(lignes, {
      ville: "Rabat",
      codes: ["RAMADAN20"],
    });

    expect(total).to.equal(435);
  });

  it("TC05 - livraison payante sous 1000 MAD", () => {
    const total = calculerTotal(lignes, {
      ville: "Rabat",
    });

    expect(total).to.equal(535);
  });

  it("TC06 - livraison offerte dès 1000 MAD", () => {
    lignes[0].quantity = 4;

    const total = calculerTotal(lignes, {
      ville: "Rabat",
    });

    expect(total).to.equal(1000);
  });

  it("TC07 - applique RAMADAN20 une seule fois", () => {
    const total = calculerTotal(lignes, {
      ville: "Rabat",
      codes: ["RAMADAN20", "RAMADAN20"],
    });

    expect(total).to.equal(435);
  });
});
