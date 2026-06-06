grammar Javascript;

// Gramatica
program: statement+ EOF; 
statement: ifStatement | assignmentStatement | consoleStatement; 
ifStatement: CONDICION IPAREN expression DPAREN block OTRO_CASO block;
block: ILLAVE statement* DLLAVE; 
assignmentStatement: IDENTIFICADOR ASIGNACION expression FIN_INTRUCCION;
consoleStatement: IMPRIMIR IPAREN expression DPAREN FIN_INTRUCCION;
expression: term ((SUMA | RESTA | COMPARACION) term)*;
term: IDENTIFICADOR | NUMERO | IPAREN expression DPAREN;


// Lexemas
CONDICION: 'if';
OTRO_CASO: 'else';
IMPRIMIR: 'console.log';
PUNTO: '.';
ASIGNACION: '=';
COMPARACION: '==';
FIN_INTRUCCION: ';';
SUMA: '+';
RESTA: '-';
IPAREN: '(';
DPAREN: ')';
ILLAVE: '{';
DLLAVE: '}';
IDENTIFICADOR: LETTER (LETTER | DIGIT | '_')*;
NUMERO: DIGIT+;
fragment LETTER: [a-zA-ZñÑ];
fragment DIGIT: [0-9];

//Ignorar espacios
WS: [ \t\r\n]+ -> skip; 