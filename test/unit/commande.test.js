const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande - paiement simulé (stub)", () => {

  let lignes;
  let options;

  beforeEach(() => {
    lignes = [{ price: 250, quantity: 2 }];
    options = { ville: "Rabat" };
  });

  it("paiement accepté : commande PAYEE et bon montant débité", async () => {

    // Arrange
    const paiement = {
      debiter: sinon.stub().resolves({
        ok: true,
        id: "TX-001"
      })
    };

    // Act
    const resultat = await passerCommande(
      lignes,
      options,
      paiement
    );

    // Assert
    expect(resultat.statut).to.equal("PAYEE");
    expect(resultat.total).to.equal(535);
    expect(resultat.transaction).to.equal("TX-001");

    sinon.assert.calledOnceWithExactly(
      paiement.debiter,
      535
    );
  });

  it("paiement refusé : commande REFUSEE", async () => {

    // Arrange
    const paiement = {
      debiter: sinon.stub().resolves({
        ok: false
      })
    };

    // Act
    const resultat = await passerCommande(
      lignes,
      options,
      paiement
    );

    // Assert
    expect(resultat.statut).to.equal("REFUSEE");
    expect(resultat.total).to.equal(535);
  });

});
