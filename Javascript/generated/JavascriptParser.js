// Generated from Javascript.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import JavascriptListener from './JavascriptListener.js';
import JavascriptVisitor from './JavascriptVisitor.js';

const serializedATN = [4,1,16,73,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,1,0,4,0,18,8,0,11,0,12,0,19,1,0,1,0,1,1,1,1,1,1,
3,1,27,8,1,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,5,3,39,8,3,10,3,12,3,
42,9,3,1,3,1,3,1,4,1,4,1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,5,
6,60,8,6,10,6,12,6,63,9,6,1,7,1,7,1,7,1,7,1,7,1,7,3,7,71,8,7,1,7,0,0,8,0,
2,4,6,8,10,12,14,0,1,2,0,6,6,8,9,71,0,17,1,0,0,0,2,26,1,0,0,0,4,28,1,0,0,
0,6,36,1,0,0,0,8,45,1,0,0,0,10,50,1,0,0,0,12,56,1,0,0,0,14,70,1,0,0,0,16,
18,3,2,1,0,17,16,1,0,0,0,18,19,1,0,0,0,19,17,1,0,0,0,19,20,1,0,0,0,20,21,
1,0,0,0,21,22,5,0,0,1,22,1,1,0,0,0,23,27,3,4,2,0,24,27,3,8,4,0,25,27,3,10,
5,0,26,23,1,0,0,0,26,24,1,0,0,0,26,25,1,0,0,0,27,3,1,0,0,0,28,29,5,1,0,0,
29,30,5,10,0,0,30,31,3,12,6,0,31,32,5,11,0,0,32,33,3,6,3,0,33,34,5,2,0,0,
34,35,3,6,3,0,35,5,1,0,0,0,36,40,5,12,0,0,37,39,3,2,1,0,38,37,1,0,0,0,39,
42,1,0,0,0,40,38,1,0,0,0,40,41,1,0,0,0,41,43,1,0,0,0,42,40,1,0,0,0,43,44,
5,13,0,0,44,7,1,0,0,0,45,46,5,14,0,0,46,47,5,5,0,0,47,48,3,12,6,0,48,49,
5,7,0,0,49,9,1,0,0,0,50,51,5,3,0,0,51,52,5,10,0,0,52,53,3,12,6,0,53,54,5,
11,0,0,54,55,5,7,0,0,55,11,1,0,0,0,56,61,3,14,7,0,57,58,7,0,0,0,58,60,3,
14,7,0,59,57,1,0,0,0,60,63,1,0,0,0,61,59,1,0,0,0,61,62,1,0,0,0,62,13,1,0,
0,0,63,61,1,0,0,0,64,71,5,14,0,0,65,71,5,15,0,0,66,67,5,10,0,0,67,68,3,12,
6,0,68,69,5,11,0,0,69,71,1,0,0,0,70,64,1,0,0,0,70,65,1,0,0,0,70,66,1,0,0,
0,71,15,1,0,0,0,5,19,26,40,61,70];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class JavascriptParser extends antlr4.Parser {

    static grammarFileName = "Javascript.g4";
    static literalNames = [ null, "'if'", "'else'", "'console.log'", "'.'", 
                            "'='", "'=='", "';'", "'+'", "'-'", "'('", "')'", 
                            "'{'", "'}'" ];
    static symbolicNames = [ null, "CONDICION", "OTRO_CASO", "IMPRIMIR", 
                             "PUNTO", "ASIGNACION", "COMPARACION", "FIN_INTRUCCION", 
                             "SUMA", "RESTA", "IPAREN", "DPAREN", "ILLAVE", 
                             "DLLAVE", "IDENTIFICADOR", "NUMERO", "WS" ];
    static ruleNames = [ "program", "statement", "ifStatement", "block", 
                         "assignmentStatement", "consoleStatement", "expression", 
                         "term" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = JavascriptParser.ruleNames;
        this.literalNames = JavascriptParser.literalNames;
        this.symbolicNames = JavascriptParser.symbolicNames;
    }



	program() {
	    let localctx = new ProgramContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, JavascriptParser.RULE_program);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 17; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 16;
	            this.statement();
	            this.state = 19; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while((((_la) & ~0x1f) === 0 && ((1 << _la) & 16394) !== 0));
	        this.state = 21;
	        this.match(JavascriptParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	statement() {
	    let localctx = new StatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, JavascriptParser.RULE_statement);
	    try {
	        this.state = 26;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 1:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 23;
	            this.ifStatement();
	            break;
	        case 14:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 24;
	            this.assignmentStatement();
	            break;
	        case 3:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 25;
	            this.consoleStatement();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	ifStatement() {
	    let localctx = new IfStatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, JavascriptParser.RULE_ifStatement);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 28;
	        this.match(JavascriptParser.CONDICION);
	        this.state = 29;
	        this.match(JavascriptParser.IPAREN);
	        this.state = 30;
	        this.expression();
	        this.state = 31;
	        this.match(JavascriptParser.DPAREN);
	        this.state = 32;
	        this.block();
	        this.state = 33;
	        this.match(JavascriptParser.OTRO_CASO);
	        this.state = 34;
	        this.block();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	block() {
	    let localctx = new BlockContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, JavascriptParser.RULE_block);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 36;
	        this.match(JavascriptParser.ILLAVE);
	        this.state = 40;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 16394) !== 0)) {
	            this.state = 37;
	            this.statement();
	            this.state = 42;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 43;
	        this.match(JavascriptParser.DLLAVE);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	assignmentStatement() {
	    let localctx = new AssignmentStatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, JavascriptParser.RULE_assignmentStatement);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 45;
	        this.match(JavascriptParser.IDENTIFICADOR);
	        this.state = 46;
	        this.match(JavascriptParser.ASIGNACION);
	        this.state = 47;
	        this.expression();
	        this.state = 48;
	        this.match(JavascriptParser.FIN_INTRUCCION);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	consoleStatement() {
	    let localctx = new ConsoleStatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, JavascriptParser.RULE_consoleStatement);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 50;
	        this.match(JavascriptParser.IMPRIMIR);
	        this.state = 51;
	        this.match(JavascriptParser.IPAREN);
	        this.state = 52;
	        this.expression();
	        this.state = 53;
	        this.match(JavascriptParser.DPAREN);
	        this.state = 54;
	        this.match(JavascriptParser.FIN_INTRUCCION);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	expression() {
	    let localctx = new ExpressionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, JavascriptParser.RULE_expression);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 56;
	        this.term();
	        this.state = 61;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 832) !== 0)) {
	            this.state = 57;
	            _la = this._input.LA(1);
	            if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 832) !== 0))) {
	            this._errHandler.recoverInline(this);
	            }
	            else {
	            	this._errHandler.reportMatch(this);
	                this.consume();
	            }
	            this.state = 58;
	            this.term();
	            this.state = 63;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	term() {
	    let localctx = new TermContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, JavascriptParser.RULE_term);
	    try {
	        this.state = 70;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 14:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 64;
	            this.match(JavascriptParser.IDENTIFICADOR);
	            break;
	        case 15:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 65;
	            this.match(JavascriptParser.NUMERO);
	            break;
	        case 10:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 66;
	            this.match(JavascriptParser.IPAREN);
	            this.state = 67;
	            this.expression();
	            this.state = 68;
	            this.match(JavascriptParser.DPAREN);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

JavascriptParser.EOF = antlr4.Token.EOF;
JavascriptParser.CONDICION = 1;
JavascriptParser.OTRO_CASO = 2;
JavascriptParser.IMPRIMIR = 3;
JavascriptParser.PUNTO = 4;
JavascriptParser.ASIGNACION = 5;
JavascriptParser.COMPARACION = 6;
JavascriptParser.FIN_INTRUCCION = 7;
JavascriptParser.SUMA = 8;
JavascriptParser.RESTA = 9;
JavascriptParser.IPAREN = 10;
JavascriptParser.DPAREN = 11;
JavascriptParser.ILLAVE = 12;
JavascriptParser.DLLAVE = 13;
JavascriptParser.IDENTIFICADOR = 14;
JavascriptParser.NUMERO = 15;
JavascriptParser.WS = 16;

JavascriptParser.RULE_program = 0;
JavascriptParser.RULE_statement = 1;
JavascriptParser.RULE_ifStatement = 2;
JavascriptParser.RULE_block = 3;
JavascriptParser.RULE_assignmentStatement = 4;
JavascriptParser.RULE_consoleStatement = 5;
JavascriptParser.RULE_expression = 6;
JavascriptParser.RULE_term = 7;

class ProgramContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_program;
    }

	EOF() {
	    return this.getToken(JavascriptParser.EOF, 0);
	};

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterProgram(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitProgram(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitProgram(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_statement;
    }

	ifStatement() {
	    return this.getTypedRuleContext(IfStatementContext,0);
	};

	assignmentStatement() {
	    return this.getTypedRuleContext(AssignmentStatementContext,0);
	};

	consoleStatement() {
	    return this.getTypedRuleContext(ConsoleStatementContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class IfStatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_ifStatement;
    }

	CONDICION() {
	    return this.getToken(JavascriptParser.CONDICION, 0);
	};

	IPAREN() {
	    return this.getToken(JavascriptParser.IPAREN, 0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	DPAREN() {
	    return this.getToken(JavascriptParser.DPAREN, 0);
	};

	block = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(BlockContext);
	    } else {
	        return this.getTypedRuleContext(BlockContext,i);
	    }
	};

	OTRO_CASO() {
	    return this.getToken(JavascriptParser.OTRO_CASO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterIfStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitIfStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitIfStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BlockContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_block;
    }

	ILLAVE() {
	    return this.getToken(JavascriptParser.ILLAVE, 0);
	};

	DLLAVE() {
	    return this.getToken(JavascriptParser.DLLAVE, 0);
	};

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterBlock(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitBlock(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitBlock(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AssignmentStatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_assignmentStatement;
    }

	IDENTIFICADOR() {
	    return this.getToken(JavascriptParser.IDENTIFICADOR, 0);
	};

	ASIGNACION() {
	    return this.getToken(JavascriptParser.ASIGNACION, 0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	FIN_INTRUCCION() {
	    return this.getToken(JavascriptParser.FIN_INTRUCCION, 0);
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterAssignmentStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitAssignmentStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitAssignmentStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ConsoleStatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_consoleStatement;
    }

	IMPRIMIR() {
	    return this.getToken(JavascriptParser.IMPRIMIR, 0);
	};

	IPAREN() {
	    return this.getToken(JavascriptParser.IPAREN, 0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	DPAREN() {
	    return this.getToken(JavascriptParser.DPAREN, 0);
	};

	FIN_INTRUCCION() {
	    return this.getToken(JavascriptParser.FIN_INTRUCCION, 0);
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterConsoleStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitConsoleStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitConsoleStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExpressionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_expression;
    }

	term = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TermContext);
	    } else {
	        return this.getTypedRuleContext(TermContext,i);
	    }
	};

	SUMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(JavascriptParser.SUMA);
	    } else {
	        return this.getToken(JavascriptParser.SUMA, i);
	    }
	};


	RESTA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(JavascriptParser.RESTA);
	    } else {
	        return this.getToken(JavascriptParser.RESTA, i);
	    }
	};


	COMPARACION = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(JavascriptParser.COMPARACION);
	    } else {
	        return this.getToken(JavascriptParser.COMPARACION, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterExpression(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitExpression(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitExpression(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TermContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = JavascriptParser.RULE_term;
    }

	IDENTIFICADOR() {
	    return this.getToken(JavascriptParser.IDENTIFICADOR, 0);
	};

	NUMERO() {
	    return this.getToken(JavascriptParser.NUMERO, 0);
	};

	IPAREN() {
	    return this.getToken(JavascriptParser.IPAREN, 0);
	};

	expression() {
	    return this.getTypedRuleContext(ExpressionContext,0);
	};

	DPAREN() {
	    return this.getToken(JavascriptParser.DPAREN, 0);
	};

	enterRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.enterTerm(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof JavascriptListener ) {
	        listener.exitTerm(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof JavascriptVisitor ) {
	        return visitor.visitTerm(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




JavascriptParser.ProgramContext = ProgramContext; 
JavascriptParser.StatementContext = StatementContext; 
JavascriptParser.IfStatementContext = IfStatementContext; 
JavascriptParser.BlockContext = BlockContext; 
JavascriptParser.AssignmentStatementContext = AssignmentStatementContext; 
JavascriptParser.ConsoleStatementContext = ConsoleStatementContext; 
JavascriptParser.ExpressionContext = ExpressionContext; 
JavascriptParser.TermContext = TermContext; 
