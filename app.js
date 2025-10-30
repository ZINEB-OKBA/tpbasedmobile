import React from "react";

/**
 * TP JavaScript Moderne (ES6)
 * Auteur : Zineb Okba
 * Ce fichier contient les réponses complètes et documentées
 * aux exercices ES6 / JS moderne : variables, portée, fonctions,
 * modules, tableaux, objets, promesses, opérateurs modernes, etc.
 */

function App() {
  // === EXERCICE 1 ===
  // Déclaration de variables
  var x = 5;
  let y = 10;
  const z = 15;

  // Réassignation
  x = 20; // OK
  y = 30; // OK
  // z = 40; ❌ Erreur : const ne peut pas être réassignée

  // === EXERCICE 2 ===
  function testScope() {
    if (true) {
      var a = "var visible partout";
      let b = "let visible ici seulement";
    }
    console.log(a); // OK
    // console.log(b); ❌ Erreur : b n’existe que dans le bloc if
  }
  testScope();

  // === EXERCICE 3 ===
  function sayHello(name) {
    return `Bonjour ${name}`;
  }
  const sayHelloArrow = (name) => `Bonjour ${name}`;
  const hello1 = sayHello("Sara");
  const hello2 = sayHelloArrow("Ali");
  // Différence : les fonctions fléchées n'ont pas leur propre "this"

  // === EXERCICE 4 ===
  const person = {
    name: "Sara",
    sayHello: function () {
      console.log("Bonjour " + this.name); // "this" fait référence à l’objet
    },
    sayHelloArrow: () => {
      console.log("Bonjour " + this.name); // undefined (this ≠ objet)
    },
  };
  person.sayHello();
  person.sayHelloArrow();

  // === EXERCICE 5 ===
  const fruits = ["pomme", "banane", "orange"];
  fruits.push("kiwi");
  fruits.pop();

  // === EXERCICE 6 ===
  const nums = [1, 2, 3, 4, 5];
  const mult2 = nums.map((n) => n * 2);
  const pairs = nums.filter((n) => n % 2 === 0);
  const somme = nums.reduce((sum, n) => sum + n, 0);

  // === EXERCICE 7 ===
  const found = nums.find((n) => n > 3);
  const hasNeg = nums.some((n) => n < 0);
  const allPos = nums.every((n) => n > 0);

  // === EXERCICE 8 ===
  const user = { id: 1, name: "Ali", city: "Rabat" };
  const { name, city } = user;
  const { name: fullName, ...rest } = user;

  // === EXERCICE 9 ===
  const p = new Promise((resolve) => {
    setTimeout(() => resolve("Opération terminée !"), 2000);
  });
  p.then((result) => console.log(result));

  // === EXERCICE 10 ===
  async function getUsers() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      console.log("Utilisateurs :", data);
    } catch (e) {
      console.error("Erreur :", e.message);
    }
  }
  getUsers();

  // === EXERCICE 11 ===
  const nom = "Nadia";
  const hour = new Date().getHours();
  const message = `Bonjour ${nom}, il est ${hour}h`;

  // === EXERCICE 12 ===
  const arr1 = [1, 2];
  const arr2 = [...arr1, 3, 4];
  function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
  }
  const totalSum = sum(1, 2, 3, 4);

  // === EXERCICE 13 ===
  const settings = { theme: null };
  const user2 = { profile: { email: "x@y.com" } };
  const theme = settings.theme ?? "light";
  const email = user2.profile?.email;
  const city2 = user2.address?.city;

  // === GESTION DES PRODUITS ===
  const produits = [
    { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
    { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
    { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
  ];
  const aujourdHui = new Date();
  const valides = produits.filter(
    (p) => new Date(p.expireLe) > aujourdHui
  );
  const total = valides.reduce((s, p) => s + p.prix, 0);

  // === RENDU VISUEL ===
  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>TP JavaScript Moderne (ES6)</h1>

      <section>
        <h2>Exercice 1 : Variables</h2>
        <p>
          <b>x:</b> {x}, <b>y:</b> {y}, <b>z:</b> {z} (const ne peut pas être
          réassignée)
        </p>
      </section>

      <section>
        <h2>Exercice 3 : Fonctions classiques et fléchées</h2>
        <p>{hello1}</p>
        <p>{hello2}</p>
      </section>

      <section>
        <h2>Exercice 5 : Tableaux</h2>
        <p>Fruits : {fruits.join(", ")}</p>
      </section>

      <section>
        <h2>Exercice 6 : map / filter / reduce</h2>
        <p>Multipliés par 2 : {mult2.join(", ")}</p>
        <p>Nombres pairs : {pairs.join(", ")}</p>
        <p>Somme : {somme}</p>
      </section>

      <section>
        <h2>Exercice 7 : find / some / every</h2>
        <p>Premier > 3 : {found}</p>
        <p>Contient un négatif ? {hasNeg ? "Oui" : "Non"}</p>
        <p>Tous positifs ? {allPos ? "Oui" : "Non"}</p>
      </section>

      <section>
        <h2>Exercice 8 : Déstructuration</h2>
        <p>{name} habite à {city}</p>
        <p>Nom complet : {fullName}</p>
        <pre>{JSON.stringify(rest, null, 2)}</pre>
      </section>

      <section>
        <h2>Exercice 11 : Template literals</h2>
        <p>{message}</p>
      </section>

      <section>
        <h2>Exercice 12 : Spread / Rest</h2>
        <p>arr2 : {arr2.join(", ")}</p>
        <p>Somme totale : {totalSum}</p>
      </section>

      <section>
        <h2>Exercice 13 : Optional chaining</h2>
        <p>Thème : {theme}</p>
        <p>Email : {email}</p>
        <p>City : {city2 ? city2 : "undefined"}</p>
      </section>

      <section>
        <h2>Gestion des produits</h2>
        <p>Produits valides :</p>
        <pre>{JSON.stringify(valides, null, 2)}</pre>
        <p>Total : {total} DH</p>
      </section>
    </div>
  );
}

export default App;
