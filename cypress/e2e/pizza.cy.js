describe("Pizza App Tests", () => {

  beforeEach(() => {
    cy.visit("http://localhost:5173/order");
  });

  //  inputa metin girme
  it("inputa isim yazılabiliyor", () => {
    cy.get('input[placeholder="İsminizi girin"]')
      .type("Talha")
      .should("have.value", "Talha");
  });

  //  birden fazla malzeme seçme
  it("birden fazla malzeme seçilebiliyor", () => {
    cy.contains("Pepperoni").click();
    cy.contains("Sosis").click();
    cy.contains("Mısır").click();

    cy.contains("Pepperoni")
      .find('input')
      .should("be.checked");

    cy.contains("Sosis")
      .find('input')
      .should("be.checked");

    cy.contains("Mısır")
      .find('input')
      .should("be.checked");
  });

  //  form gönderme
  it("form gönderiliyor", () => {
    cy.get('input[placeholder="İsminizi girin"]').type("Talha");
    cy.contains("Orta").click();        
    cy.get("select").select(1);

    cy.contains("Pepperoni").click();
    cy.contains("Sosis").click();

    cy.get("button").contains("SİPARİŞ VER").click();

    cy.url().should("include", "/success");
  });

});