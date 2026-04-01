/**
 * App.tsx - arquivo principal em React Native com TypeScript.
 *
 * TSX significa TypeScript + JSX: escrevemos marcação com HTML dentro
 * do JavaScript/TypeScript. O JSX é transformado em chamadas de função que
 * criam elementos de interface (compentes)
 *
 * @format
 */
 
// Importamos o hook useState do React. Hooks aao funções que conectam
// componentes funcionais a recursos do React (como estado).
 
import { useState } from "react";
 
// Importamos componentes prontos do pacote react-native
// Cada um representa um tipo de elemento na tela (caixas, texto, entrada, etc..)
 
import {
  Button,
  StatusBar, // Barra de status do sistema
  StyleSheet, // API para criar estilo de forma otomatizada e tipada
  Text,
  TextInput, // Campo onde o usuario digita
  TouchableOpacity, //Area tocavel com feedback visual (opacidade ao tocar)
  View // Container generico - equivalente <div> na web, agrupa o layout
} from 'react-native';
 
// Importamos a segunda tela criada em arquivo separado
import SegundaTela from './segundatela';
 
/**
 * Componente funcional App: é uma função que retorna o que deve aparecer na tela.
 * Em React Native, a árvore de componentes começa normalmente nesse arquivo
 */
 
function App() {
  // useState cria um estado - um valor que pode mudar com o tempo.
  // Quando mudamos o estado com setNome, o React redesenha (re-rendenriza) a tela.
  // useState ('') começa com string vazia: ainda não há nome digitado.
  const [nome, setNome] = useState<string>('');
 
  // Função chamada sempre que o usuário altera o texto no TextInput.
  // o parámetro "texto" é conteúdo atual do campo após a digitação.
 
//Estado que representa qual tela está ativa.
// "home" = primeira tela (este conteúdo).
// "segunda" = componente SegundaTela
const [telaAtual, setTelaAtual] = useState<'home' | 'segunda'>('home');
 
  const aoDigitarNome = (texto: string) => {
    //Atualiza o estado; a interface mostrará "Olá, ..." com novo valor.
    setNome(texto);
  };
       //Função do botão extra: zera o nome e o campo voltar a ser vazio (string vazia)
   const limparNome = () => {
     setNome('');
 
  };
  // Função que 'navega' para a segunda tela.
  // Aqui, navegar significa apenas mudar o valor do estado telaAtual
  const irParaSegundaTela = () => {
    setTelaAtual('segunda');
  };
 
  // Função que volta para a tela inicial
  const voltarParaHome = () => {
    setTelaAtual('home');
  };
  // Navegação sem biblioteca.
  // Se telaAtual for "segunda", renderizamos o componente SegundaTela.
  // Notee a passagem de props:
  // - nome{nome} envia o nome digitado
  // aoVoltar={voltarParaHome} envie a função de voltar.
 
  if (telaAtual === 'segunda') {
    return <SegundaTela nome={nome} aoVoltar={voltarParaHome} />;
  }
 
  // return com JSX/TSX: Descrever a hierarquia visual da tela.
  return (
    // View é o container principal: ocupa a tela e centraliza o conteúdo (via estilos)
    <View style={styles.container}>
      {/* {StatusBar com coteúdo escuro combina com o fundo claro */}
      <StatusBar barStyle="dark-content" />
      {/* {Título em destaque} */}
      <Text style={styles.titulo}>Meu Primeiro App</Text>
 
      {/*{Texto explicativo para iniciante} */}
      <Text style={styles.texto}>Digite seu nome abaixo</Text>
      {/* {TextInput é um campo de entrada. "value" liga o input ao estado
      (componente controlado). Sempre que o nome muda, o campo mostra esse valor
      onChangeText dispara cada tecla: passamos o texto setNome via aoDigitarNome} */}
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={aoDigitarNome}
        placeholder="Seu nome"
        placeholderTextColor={"#888888"}
        //Teclado com primeira letra maiuscula (mais natural para nomes)
        autoCapitalize="words"
 
      />
      {/*{
      Button: Componente de botão nativo. Ao pressionar, abrimos um Alert
      para mostrar que o toque funcionou (opcional no fluxo - a saudação na tela
      já atualiza ao digitar)
      }*/
      }
      <View style={styles.espacoBotao}>
        <Button title="Ir para a proxima tela"
        color="#2563eb" onPress={irParaSegundaTela} />
      </View>
      <Text style={styles.saudacao}>Olá {nome}</Text>
      {/* Botão extra: TouchableOpacity envolve o Text para estilo customizado */}
      <TouchableOpacity
        style={styles.botaoLimpar}
        onPress={limparNome}
        activeOpacity={0.7}
      >
        <Text style={styles.botaoLimparTexto}>Limpar Nome</Text>
      </TouchableOpacity>
    </View>
  )
 
}
 
const styles = StyleSheet.create({
  //container: preenche a tela (flex: 1) e centraliza os filhos no eixo cruzado principal
  container: {
    flex: 1, // Ocupa todo o espaço disponivel no pai (a tela)
    justifyContent: 'center', // Centraliza no eixo X
    alignItems: 'center', // Centraliza no eixo Y
    paddingHorizontal: 24, // Espaço nas laterais para nao colar nas bordas
    backgroundColor: '#f5f5f5', // Fundo claro
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
    textAlign: 'center',
  },
  texto: {
    fontSize: 16,
  },
  input: {
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1a1a1a', //Texto digitado escuro
    backgroundColor: '#ffffff',
    marginBottom: 16,
 
  },
  espacoBotao: {
    marginBottom: 20,
    width: '100%',
    maxWidth: 320
  },
  saudacao: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 24,
    textAlign: 'center',
  },
  botaoLimpar: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db'
  },
  botaoLimparTexto: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '500',
  },
})
export default App;
 
 