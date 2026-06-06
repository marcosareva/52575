// Generated from Javascript.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';


const serializedATN = [4,0,16,103,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,
4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,
12,2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,1,0,1,0,1,0,1,1,1,1,
1,1,1,1,1,1,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,1,4,
1,4,1,5,1,5,1,5,1,6,1,6,1,7,1,7,1,8,1,8,1,9,1,9,1,10,1,10,1,11,1,11,1,12,
1,12,1,13,1,13,1,13,1,13,5,13,83,8,13,10,13,12,13,86,9,13,1,14,4,14,89,8,
14,11,14,12,14,90,1,15,1,15,1,16,1,16,1,17,4,17,98,8,17,11,17,12,17,99,1,
17,1,17,0,0,18,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,23,12,
25,13,27,14,29,15,31,0,33,0,35,16,1,0,3,4,0,65,90,97,122,209,209,241,241,
1,0,48,57,3,0,9,10,13,13,32,32,105,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,
7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,
0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,0,27,1,0,0,0,0,29,
1,0,0,0,0,35,1,0,0,0,1,37,1,0,0,0,3,40,1,0,0,0,5,45,1,0,0,0,7,57,1,0,0,0,
9,59,1,0,0,0,11,61,1,0,0,0,13,64,1,0,0,0,15,66,1,0,0,0,17,68,1,0,0,0,19,
70,1,0,0,0,21,72,1,0,0,0,23,74,1,0,0,0,25,76,1,0,0,0,27,78,1,0,0,0,29,88,
1,0,0,0,31,92,1,0,0,0,33,94,1,0,0,0,35,97,1,0,0,0,37,38,5,105,0,0,38,39,
5,102,0,0,39,2,1,0,0,0,40,41,5,101,0,0,41,42,5,108,0,0,42,43,5,115,0,0,43,
44,5,101,0,0,44,4,1,0,0,0,45,46,5,99,0,0,46,47,5,111,0,0,47,48,5,110,0,0,
48,49,5,115,0,0,49,50,5,111,0,0,50,51,5,108,0,0,51,52,5,101,0,0,52,53,5,
46,0,0,53,54,5,108,0,0,54,55,5,111,0,0,55,56,5,103,0,0,56,6,1,0,0,0,57,58,
5,46,0,0,58,8,1,0,0,0,59,60,5,61,0,0,60,10,1,0,0,0,61,62,5,61,0,0,62,63,
5,61,0,0,63,12,1,0,0,0,64,65,5,59,0,0,65,14,1,0,0,0,66,67,5,43,0,0,67,16,
1,0,0,0,68,69,5,45,0,0,69,18,1,0,0,0,70,71,5,40,0,0,71,20,1,0,0,0,72,73,
5,41,0,0,73,22,1,0,0,0,74,75,5,123,0,0,75,24,1,0,0,0,76,77,5,125,0,0,77,
26,1,0,0,0,78,84,3,31,15,0,79,83,3,31,15,0,80,83,3,33,16,0,81,83,5,95,0,
0,82,79,1,0,0,0,82,80,1,0,0,0,82,81,1,0,0,0,83,86,1,0,0,0,84,82,1,0,0,0,
84,85,1,0,0,0,85,28,1,0,0,0,86,84,1,0,0,0,87,89,3,33,16,0,88,87,1,0,0,0,
89,90,1,0,0,0,90,88,1,0,0,0,90,91,1,0,0,0,91,30,1,0,0,0,92,93,7,0,0,0,93,
32,1,0,0,0,94,95,7,1,0,0,95,34,1,0,0,0,96,98,7,2,0,0,97,96,1,0,0,0,98,99,
1,0,0,0,99,97,1,0,0,0,99,100,1,0,0,0,100,101,1,0,0,0,101,102,6,17,0,0,102,
36,1,0,0,0,5,0,82,84,90,99,1,6,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

export default class JavascriptLexer extends antlr4.Lexer {

    static grammarFileName = "Javascript.g4";
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	static modeNames = [ "DEFAULT_MODE" ];
	static literalNames = [ null, "'if'", "'else'", "'console.log'", "'.'", 
                         "'='", "'=='", "';'", "'+'", "'-'", "'('", "')'", 
                         "'{'", "'}'" ];
	static symbolicNames = [ null, "CONDICION", "OTRO_CASO", "IMPRIMIR", "PUNTO", 
                          "ASIGNACION", "COMPARACION", "FIN_INTRUCCION", 
                          "SUMA", "RESTA", "IPAREN", "DPAREN", "ILLAVE", 
                          "DLLAVE", "IDENTIFICADOR", "NUMERO", "WS" ];
	static ruleNames = [ "CONDICION", "OTRO_CASO", "IMPRIMIR", "PUNTO", "ASIGNACION", 
                      "COMPARACION", "FIN_INTRUCCION", "SUMA", "RESTA", 
                      "IPAREN", "DPAREN", "ILLAVE", "DLLAVE", "IDENTIFICADOR", 
                      "NUMERO", "LETTER", "DIGIT", "WS" ];

    constructor(input) {
        super(input)
        this._interp = new antlr4.atn.LexerATNSimulator(this, atn, decisionsToDFA, new antlr4.atn.PredictionContextCache());
    }
}

JavascriptLexer.EOF = antlr4.Token.EOF;
JavascriptLexer.CONDICION = 1;
JavascriptLexer.OTRO_CASO = 2;
JavascriptLexer.IMPRIMIR = 3;
JavascriptLexer.PUNTO = 4;
JavascriptLexer.ASIGNACION = 5;
JavascriptLexer.COMPARACION = 6;
JavascriptLexer.FIN_INTRUCCION = 7;
JavascriptLexer.SUMA = 8;
JavascriptLexer.RESTA = 9;
JavascriptLexer.IPAREN = 10;
JavascriptLexer.DPAREN = 11;
JavascriptLexer.ILLAVE = 12;
JavascriptLexer.DLLAVE = 13;
JavascriptLexer.IDENTIFICADOR = 14;
JavascriptLexer.NUMERO = 15;
JavascriptLexer.WS = 16;



