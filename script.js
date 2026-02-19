
document.addEventListener("DOMContentLoaded", () => {

  // Osztók számolása
  const inputBtn = document.getElementById("btn");
  const output = document.getElementById("eredmeny");

  if(inputBtn && output){
    inputBtn.addEventListener("click", () => {
      let number = Number(document.getElementById("Num").value);
      if(number <= 0 || !Number.isInteger(number)){
        output.innerText = "Pozitív egész számot adj meg!";
        return;
      }

      let db = 0;
      let osztokArr = [];
      for (let i = 1; i <= number; i++) {
        if (number % i === 0) {
          db++;
          osztokArr.push(i);
        }
      }
      let osztok = osztokArr.join(", ");

      output.innerHTML = `<div class="output">Osztók: ${osztok}<br>Az osztók száma: ${db}</div>`;
    });
  }

  // LNKO rész
  const LnkoBtn = document.getElementById("LnkoBtn");
  const LnkoOutput = document.getElementById("LnkoOutput");

  if(LnkoBtn && LnkoOutput){
    LnkoBtn.addEventListener("click", () => {
      const inputOne = document.getElementById("numberOne");
      const inputTwo = document.getElementById("numberTwo");
      if (!inputOne || !inputTwo) {
        LnkoOutput.textContent = "Hiányzó input mező!";
        return;
      }

      let numberOne = Number(inputOne.value);
      let numberTwo = Number(inputTwo.value);

      if (!Number.isInteger(numberOne) || numberOne <= 0 ||
          !Number.isInteger(numberTwo) || numberTwo <= 0) {
        LnkoOutput.textContent = "Kérlek, pozitív egész számokat adj meg!";
        return;
      }

      while (numberTwo !== 0) {
        let temp = numberTwo;
        numberTwo = numberOne % numberTwo;
        numberOne = temp;
      }

      LnkoOutput.textContent = "LNKO: " + numberOne;
       
    }); 
  }
  
  //LKKT rész

  const LkktBtn = document.getElementById("LkktBtn");
  const LkktOutput = document.getElementById("LkktOutput");

if (LkktBtn && LkktOutput) {
  LkktBtn.addEventListener("click", () => {
    const NumOne = document.getElementById("NumOne");
    const NumTwo = document.getElementById("NumTwo");

    if (!NumOne || !NumTwo) {
      LkktOutput.textContent = "Hiányzó input mező!";
      return;
    }

    let numberOne1 = Number(NumOne.value);
    let numberTwo2 = Number(NumTwo.value);

    if (!Number.isInteger(numberOne1) || numberOne1 <= 0 ||
        !Number.isInteger(numberTwo2) || numberTwo2 <= 0) {
      LkktOutput.textContent = "Kérlek, pozitív egész számokat adj meg!";
      return;
    }

    // Eredeti számok mentése
    let a = numberOne1;
    let b = numberTwo2;

    // LNKO számítása (Euklideszi algoritmus)
    while (numberTwo2 !== 0) {
      let temp = numberTwo2;
      numberTwo2 = numberOne1 % numberTwo2;
      numberOne1 = temp;
    }

    let lnko = numberOne1;           // LNKO
    let lkkt = (a * b) / lnko;       // LKKT képlet: a*b / LNKO

    LkktOutput.textContent = "LKKT: " + lkkt;
  });
}
  
});