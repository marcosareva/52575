// Generated from c:/Users/Lenovo Slim 3/OneDrive/Documentos/Sintaxis y Semántica de Lenguajes/52575/Javascript/Javascript.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.Lexer;
import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.Token;
import org.antlr.v4.runtime.TokenStream;
import org.antlr.v4.runtime.*;
import org.antlr.v4.runtime.atn.*;
import org.antlr.v4.runtime.dfa.DFA;
import org.antlr.v4.runtime.misc.*;

@SuppressWarnings({"all", "warnings", "unchecked", "unused", "cast", "CheckReturnValue", "this-escape"})
public class JavascriptLexer extends Lexer {
	static { RuntimeMetaData.checkVersion("4.13.1", RuntimeMetaData.VERSION); }

	protected static final DFA[] _decisionToDFA;
	protected static final PredictionContextCache _sharedContextCache =
		new PredictionContextCache();
	public static final int
		CONDICION=1, OTRO_CASO=2, IMPRIMIR=3, PUNTO=4, ASIGNACION=5, COMPARACION=6, 
		FIN_INTRUCCION=7, SUMA=8, RESTA=9, IPAREN=10, DPAREN=11, ILLAVE=12, DLLAVE=13, 
		IDENTIFICADOR=14, NUMERO=15, WS=16;
	public static String[] channelNames = {
		"DEFAULT_TOKEN_CHANNEL", "HIDDEN"
	};

	public static String[] modeNames = {
		"DEFAULT_MODE"
	};

	private static String[] makeRuleNames() {
		return new String[] {
			"CONDICION", "OTRO_CASO", "IMPRIMIR", "PUNTO", "ASIGNACION", "COMPARACION", 
			"FIN_INTRUCCION", "SUMA", "RESTA", "IPAREN", "DPAREN", "ILLAVE", "DLLAVE", 
			"IDENTIFICADOR", "NUMERO", "LETTER", "DIGIT", "WS"
		};
	}
	public static final String[] ruleNames = makeRuleNames();

	private static String[] makeLiteralNames() {
		return new String[] {
			null, "'if'", "'else'", "'console.log'", "'.'", "'='", "'=='", "';'", 
			"'+'", "'-'", "'('", "')'", "'{'", "'}'"
		};
	}
	private static final String[] _LITERAL_NAMES = makeLiteralNames();
	private static String[] makeSymbolicNames() {
		return new String[] {
			null, "CONDICION", "OTRO_CASO", "IMPRIMIR", "PUNTO", "ASIGNACION", "COMPARACION", 
			"FIN_INTRUCCION", "SUMA", "RESTA", "IPAREN", "DPAREN", "ILLAVE", "DLLAVE", 
			"IDENTIFICADOR", "NUMERO", "WS"
		};
	}
	private static final String[] _SYMBOLIC_NAMES = makeSymbolicNames();
	public static final Vocabulary VOCABULARY = new VocabularyImpl(_LITERAL_NAMES, _SYMBOLIC_NAMES);

	/**
	 * @deprecated Use {@link #VOCABULARY} instead.
	 */
	@Deprecated
	public static final String[] tokenNames;
	static {
		tokenNames = new String[_SYMBOLIC_NAMES.length];
		for (int i = 0; i < tokenNames.length; i++) {
			tokenNames[i] = VOCABULARY.getLiteralName(i);
			if (tokenNames[i] == null) {
				tokenNames[i] = VOCABULARY.getSymbolicName(i);
			}

			if (tokenNames[i] == null) {
				tokenNames[i] = "<INVALID>";
			}
		}
	}

	@Override
	@Deprecated
	public String[] getTokenNames() {
		return tokenNames;
	}

	@Override

	public Vocabulary getVocabulary() {
		return VOCABULARY;
	}


	public JavascriptLexer(CharStream input) {
		super(input);
		_interp = new LexerATNSimulator(this,_ATN,_decisionToDFA,_sharedContextCache);
	}

	@Override
	public String getGrammarFileName() { return "Javascript.g4"; }

	@Override
	public String[] getRuleNames() { return ruleNames; }

	@Override
	public String getSerializedATN() { return _serializedATN; }

	@Override
	public String[] getChannelNames() { return channelNames; }

	@Override
	public String[] getModeNames() { return modeNames; }

	@Override
	public ATN getATN() { return _ATN; }

	public static final String _serializedATN =
		"\u0004\u0000\u0010g\u0006\uffff\uffff\u0002\u0000\u0007\u0000\u0002\u0001"+
		"\u0007\u0001\u0002\u0002\u0007\u0002\u0002\u0003\u0007\u0003\u0002\u0004"+
		"\u0007\u0004\u0002\u0005\u0007\u0005\u0002\u0006\u0007\u0006\u0002\u0007"+
		"\u0007\u0007\u0002\b\u0007\b\u0002\t\u0007\t\u0002\n\u0007\n\u0002\u000b"+
		"\u0007\u000b\u0002\f\u0007\f\u0002\r\u0007\r\u0002\u000e\u0007\u000e\u0002"+
		"\u000f\u0007\u000f\u0002\u0010\u0007\u0010\u0002\u0011\u0007\u0011\u0001"+
		"\u0000\u0001\u0000\u0001\u0000\u0001\u0001\u0001\u0001\u0001\u0001\u0001"+
		"\u0001\u0001\u0001\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001"+
		"\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001"+
		"\u0002\u0001\u0002\u0001\u0003\u0001\u0003\u0001\u0004\u0001\u0004\u0001"+
		"\u0005\u0001\u0005\u0001\u0005\u0001\u0006\u0001\u0006\u0001\u0007\u0001"+
		"\u0007\u0001\b\u0001\b\u0001\t\u0001\t\u0001\n\u0001\n\u0001\u000b\u0001"+
		"\u000b\u0001\f\u0001\f\u0001\r\u0001\r\u0001\r\u0001\r\u0005\rS\b\r\n"+
		"\r\f\rV\t\r\u0001\u000e\u0004\u000eY\b\u000e\u000b\u000e\f\u000eZ\u0001"+
		"\u000f\u0001\u000f\u0001\u0010\u0001\u0010\u0001\u0011\u0004\u0011b\b"+
		"\u0011\u000b\u0011\f\u0011c\u0001\u0011\u0001\u0011\u0000\u0000\u0012"+
		"\u0001\u0001\u0003\u0002\u0005\u0003\u0007\u0004\t\u0005\u000b\u0006\r"+
		"\u0007\u000f\b\u0011\t\u0013\n\u0015\u000b\u0017\f\u0019\r\u001b\u000e"+
		"\u001d\u000f\u001f\u0000!\u0000#\u0010\u0001\u0000\u0003\u0004\u0000A"+
		"Zaz\u00d1\u00d1\u00f1\u00f1\u0001\u000009\u0003\u0000\t\n\r\r  i\u0000"+
		"\u0001\u0001\u0000\u0000\u0000\u0000\u0003\u0001\u0000\u0000\u0000\u0000"+
		"\u0005\u0001\u0000\u0000\u0000\u0000\u0007\u0001\u0000\u0000\u0000\u0000"+
		"\t\u0001\u0000\u0000\u0000\u0000\u000b\u0001\u0000\u0000\u0000\u0000\r"+
		"\u0001\u0000\u0000\u0000\u0000\u000f\u0001\u0000\u0000\u0000\u0000\u0011"+
		"\u0001\u0000\u0000\u0000\u0000\u0013\u0001\u0000\u0000\u0000\u0000\u0015"+
		"\u0001\u0000\u0000\u0000\u0000\u0017\u0001\u0000\u0000\u0000\u0000\u0019"+
		"\u0001\u0000\u0000\u0000\u0000\u001b\u0001\u0000\u0000\u0000\u0000\u001d"+
		"\u0001\u0000\u0000\u0000\u0000#\u0001\u0000\u0000\u0000\u0001%\u0001\u0000"+
		"\u0000\u0000\u0003(\u0001\u0000\u0000\u0000\u0005-\u0001\u0000\u0000\u0000"+
		"\u00079\u0001\u0000\u0000\u0000\t;\u0001\u0000\u0000\u0000\u000b=\u0001"+
		"\u0000\u0000\u0000\r@\u0001\u0000\u0000\u0000\u000fB\u0001\u0000\u0000"+
		"\u0000\u0011D\u0001\u0000\u0000\u0000\u0013F\u0001\u0000\u0000\u0000\u0015"+
		"H\u0001\u0000\u0000\u0000\u0017J\u0001\u0000\u0000\u0000\u0019L\u0001"+
		"\u0000\u0000\u0000\u001bN\u0001\u0000\u0000\u0000\u001dX\u0001\u0000\u0000"+
		"\u0000\u001f\\\u0001\u0000\u0000\u0000!^\u0001\u0000\u0000\u0000#a\u0001"+
		"\u0000\u0000\u0000%&\u0005i\u0000\u0000&\'\u0005f\u0000\u0000\'\u0002"+
		"\u0001\u0000\u0000\u0000()\u0005e\u0000\u0000)*\u0005l\u0000\u0000*+\u0005"+
		"s\u0000\u0000+,\u0005e\u0000\u0000,\u0004\u0001\u0000\u0000\u0000-.\u0005"+
		"c\u0000\u0000./\u0005o\u0000\u0000/0\u0005n\u0000\u000001\u0005s\u0000"+
		"\u000012\u0005o\u0000\u000023\u0005l\u0000\u000034\u0005e\u0000\u0000"+
		"45\u0005.\u0000\u000056\u0005l\u0000\u000067\u0005o\u0000\u000078\u0005"+
		"g\u0000\u00008\u0006\u0001\u0000\u0000\u00009:\u0005.\u0000\u0000:\b\u0001"+
		"\u0000\u0000\u0000;<\u0005=\u0000\u0000<\n\u0001\u0000\u0000\u0000=>\u0005"+
		"=\u0000\u0000>?\u0005=\u0000\u0000?\f\u0001\u0000\u0000\u0000@A\u0005"+
		";\u0000\u0000A\u000e\u0001\u0000\u0000\u0000BC\u0005+\u0000\u0000C\u0010"+
		"\u0001\u0000\u0000\u0000DE\u0005-\u0000\u0000E\u0012\u0001\u0000\u0000"+
		"\u0000FG\u0005(\u0000\u0000G\u0014\u0001\u0000\u0000\u0000HI\u0005)\u0000"+
		"\u0000I\u0016\u0001\u0000\u0000\u0000JK\u0005{\u0000\u0000K\u0018\u0001"+
		"\u0000\u0000\u0000LM\u0005}\u0000\u0000M\u001a\u0001\u0000\u0000\u0000"+
		"NT\u0003\u001f\u000f\u0000OS\u0003\u001f\u000f\u0000PS\u0003!\u0010\u0000"+
		"QS\u0005_\u0000\u0000RO\u0001\u0000\u0000\u0000RP\u0001\u0000\u0000\u0000"+
		"RQ\u0001\u0000\u0000\u0000SV\u0001\u0000\u0000\u0000TR\u0001\u0000\u0000"+
		"\u0000TU\u0001\u0000\u0000\u0000U\u001c\u0001\u0000\u0000\u0000VT\u0001"+
		"\u0000\u0000\u0000WY\u0003!\u0010\u0000XW\u0001\u0000\u0000\u0000YZ\u0001"+
		"\u0000\u0000\u0000ZX\u0001\u0000\u0000\u0000Z[\u0001\u0000\u0000\u0000"+
		"[\u001e\u0001\u0000\u0000\u0000\\]\u0007\u0000\u0000\u0000] \u0001\u0000"+
		"\u0000\u0000^_\u0007\u0001\u0000\u0000_\"\u0001\u0000\u0000\u0000`b\u0007"+
		"\u0002\u0000\u0000a`\u0001\u0000\u0000\u0000bc\u0001\u0000\u0000\u0000"+
		"ca\u0001\u0000\u0000\u0000cd\u0001\u0000\u0000\u0000de\u0001\u0000\u0000"+
		"\u0000ef\u0006\u0011\u0000\u0000f$\u0001\u0000\u0000\u0000\u0005\u0000"+
		"RTZc\u0001\u0006\u0000\u0000";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}