function calculateAverage() {
    var nota1 = parseFloat(document.getElementById("n1").value);
    var nota2 = parseFloat(document.getElementById("n2").value);
    
    var media = (nota1 + nota2) / 2;
    var texto = document.getElementById("result");

    if (isNaN(nota1) || isNaN(nota2)) {
        texto.innerHTML = "Please enter both grades.";
        texto.style.color = "orange";
        return;
    }

    if (media >= 7) {
        texto.innerHTML = "Average: " + media.toFixed(1) + " - Approved!";
        texto.style.color = "green";
    } else {
        texto.innerHTML = "Average: " + media.toFixed(1) + " - Failed!";
        texto.style.color = "red";
    }
}

function checkAge() {
    var ano = parseInt(document.getElementById("birthYear").value);
    var idade = 2026 - ano;
    var texto = document.getElementById("ageResult");

    if (isNaN(ano)) {
        texto.innerHTML = "Please enter your birth year.";
        texto.style.color = "orange";
        return;
    }

    if (idade >= 18) {
        texto.innerHTML = "Age: " + idade + " - Of legal age.";
        texto.style.color = "green";
    } else {
        texto.innerHTML = "Age: " + idade + " - Minor.";
        texto.style.color = "red";
    }
}