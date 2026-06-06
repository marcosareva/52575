import JavascriptVisitor from "./generated/JavascriptVisitor.js";

export class CustomJavascriptVisitor extends JavascriptVisitor {
    constructor() {
        super();
        this.memory = new Map(); // Aquí guardamos las variables
    } 

    // Métodos de paso obligatorios para recorrer el árbol
    visitProgram(ctx) { return this.visitChildren(ctx); }
    visitStatement(ctx) { return this.visitChildren(ctx); }
    visitBlock(ctx) { return this.visitChildren(ctx); }

    visitIfStatement(ctx) {
        // Resolvemos la expresión condicional completa. 
        // visitExpression nos va a devolver 1 si la condición es verdadera, o 0 si es falsa.
        const conditionResult = this.visit(ctx.expression(0));

        // Evaluamos: si dio 1, entramos al bloque del IF, de lo contrario al ELSE
        if (conditionResult === 1) {
            return this.visit(ctx.block(0)); // Bloque IF
        } else {
            return this.visit(ctx.block(1)); // Bloque ELSE (OTRO_CASO)
        }
    }

    visitExpression(ctx) {
        // Evaluamos el primer término (ej: variable)
        let res = this.visit(ctx.term(0));
        
        // Si hay operaciones (+, -, ==), las procesamos en orden estricto
        if (ctx.term().length > 1) {
            for (let i = 1; i < ctx.term().length; i++) {
                const operator = ctx.getChild(2 * i - 1).getText();
                const nextTermValue = this.visit(ctx.term(i));
                
                if (operator === '+') {
                    res += nextTermValue;
                } else if (operator === '-') {
                    res -= nextTermValue;
                } else if (operator === '==') {
                    // COMPARACIÓN SINTÁCTICA: Si son iguales devuelve 1 (true), si no 0 (false)
                    res = (res === nextTermValue) ? 1 : 0;
                }
            }
        }
        return res;
    }

    visitAssignmentStatement(ctx) {
        // El primer hijo posicional es siempre el IDENTIFICADOR (ej: variable)
        const id = ctx.getChild(0).getText();       
        // Evaluamos la expresión de la derecha para obtener el valor numérico
        const value = this.visit(ctx.expression());  
        
        // Guardamos en nuestra memoria ram simulada
        this.memory.set(id, value);                  
        return value;
    }

    visitConsoleStatement(ctx) {
        // Evaluamos la expresión que está adentro de los paréntesis de console.log
        const value = this.visit(ctx.expression());
        console.log(`\n[Salida Imprimir]: ${value}`);
        return null;
    }


    visitTerm(ctx) {
        // Si el término contiene una sub-expresión entre paréntesis (ej: (variable + 1))
        if (ctx.expression && ctx.expression()) {
            return this.visit(ctx.expression());
        }

        // Si es un nodo terminal, extraemos el texto plano de su único hijo
        const text = ctx.getChild(0).getText();
        
        // Si el texto es un número puro, lo convertimos a entero matemático
        if (/^\d+$/.test(text)) {
            return parseInt(text);
        }
        
        // Si es una variable (identificador), la buscamos en la memoria
        if (this.memory.has(text)) {
            return this.memory.get(text);
        }
        
        return 0; // Valor por defecto si se usa una variable no declarada
    }
}