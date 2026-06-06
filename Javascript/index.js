import JavascriptLexer from "./generated/JavascriptLexer.js";
import JavascriptParser from "./generated/JavascriptParser.js";
import { CustomJavascriptVisitor } from "./CustomJavascriptVisitor.js";
import antlr4, { CharStreams, CommonTokenStream } from "antlr4";
import fs from 'fs';

async function main() {
    let input;

    // 1. Intentamos leer el archivo de entrada
    try {
        input = fs.readFileSync('input.txt', 'utf8');
    } catch (err) {
        console.error("No se pudo leer el archivo input.txt.");
        return;
    }

    

    // 3. Inicializamos el Lexer para la Tabla de Tokens
    let inputStream = CharStreams.fromString(input);
    let lexer = new JavascriptLexer(inputStream);

    console.log("\n====== TABLA DE LEXEMAS Y TOKENS ======");
    console.log(String("LEXEMA").padEnd(20) + " | " + "TOKEN / TIPO");
    console.log("-".repeat(45));

    // Obtenemos los nombres de los tokens definidos en tu gramática
    const symbolicNames = JavascriptLexer.symbolicNames || [];

    let tokenActual = lexer.nextToken();

    // Recorremos todos los tokens hasta llegar al Fin de Archivo (EOF)
    while (tokenActual.type !== antlr4.Token.EOF) {
        // Limpiamos los saltos de línea para que se vean bien impresos como '\n'
        const lexeme = tokenActual.text.replace(/\n/g, '\\n').replace(/\r/g, '\\r');
        
        // Buscamos el nombre del token (ej: "IDENTIFICADOR", "ASIGNACION", etc.)
        const tokenName = symbolicNames[tokenActual.type] || `TOKEN_${tokenActual.type}`;

        console.log(lexeme.padEnd(20) + " | " + tokenName);
        tokenActual = lexer.nextToken();
    }
    console.log("=======================================\n");

    // 4. Reiniciamos el Lexer para alimentar al Parser
    lexer.reset();
    let tokenStream = new CommonTokenStream(lexer);
    let parser = new JavascriptParser(tokenStream);
    
    // Ejecutamos desde el Axioma principal de tu gramática
    let tree = parser.program(); 
    
    // 5. Evaluamos si el Parser encontró algún error sintáctico
    if (parser.syntaxErrorsCount > 0) {
        console.error("\nSe encontraron errores de sintaxis en la entrada.");
    } else {
        console.log("Entrada válida.\n");
        // Instanciamos y corremos tu árbol con el Visitor
        const visitor = new CustomJavascriptVisitor();
        visitor.visit(tree);   
    }
    // 2. Mostramos el contenido de entrada en pantalla
    console.log("\n====== ARCHIVO DE ENTRADA (input.txt) ======");
    console.log(input);
    console.log("============================================");
}

main();