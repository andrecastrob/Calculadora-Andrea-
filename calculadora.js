function sumar(a,b){
            return a+b;
        }
        function restar (a,b){
            return a - b;
        }
        function multiplicar (a,b){
            return a * b;
        }
        function dividir (a,b){
            if(b ===0){
                return "Error: No se puede dividir entre cero"
            }
            return a/b;
        }


        function calculadora(num1, num2, operacion){
            switch(operacion.toLowerCase()){
                case "sumar":
                    return sumar (num1, num2);
                case "restar":
                    return restar (num1 , num2);
                case "multiplicar":
                    return multiplicar (num1 , num2);
                case "dividir":
                    return dividir (num1 , num2) 
                default:
                    return "Operación no valida";       
            }
        }


        const numero1 = parseFloat(prompt("Ingrese el primer numero:"));
        const numero2 = parseFloat(prompt("Ingrese el segundo numero:"));
        const operacion = prompt("Ingrese la operacion(sumar, restar, multiplicar, dividir):");
        const resultado = calculadora (numero1,numero2, operacion);
        console.log("resultado:", resultado);
        alert ("resultado: " + resultado);


         function salir(){
            alert("Saliendo de la calculadora...");
            window.close();
        }

    <button onclick="salir()">Salir</button>