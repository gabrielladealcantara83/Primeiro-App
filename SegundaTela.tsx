/*
* SegundaTela.tsx
* Esta é a nossa segunda tela didática.
* Ela recebe dados da primeira tela usando props
*/

//Importamos useState para controlar se a mensagem extra será exibida ou não.
import { useState } from "react";

//Importamos componentes visuais básicos do React Native

import {
    Button,
    StatusBar, //Barra de status do sistema (hora,bateria); podendo ajustar o estilo
    StyleSheet, //API para criar estilo de forma otimizada e tipada
    Text,
    View,
} from "react-native";


//Aqui definimos o "formato" das props que esta tela espera receber.
//Props são dados passados de um componente pai para um componente filho


type SegundaTelaProps = {
    //"nome" vem da tela inicial (App.tsx)
    nome: string;
    // "AoVoltar" é uma função que a segunda tela pode chamar para voltar.
    aoVoltar: () => void;
};

//Componente funcional de segunda tela.
// Repare que recebemos as props direto nos parametros da função
function SegundaTela({ nome, aoVoltar }: SegundaTelaProps) {
    // useState para controlar se a mensagem escondida deve aparecer.
    // Começa como false: inicialmente a mensagem não é recebida
    const [mostrarMensagem, setMostrarMensagem] = useState<boolean>(false);

    //Esta função será chamada quando o usuário tocar o botão.
    const aoPressionarMostrarMensagem = () => {
        //Atualizamos o estado para true e o React re-renderiza a tela.
        setMostrarMensagem(true);
    };

    // JSX/TSX da segunda tela

    return (
        //View principal ocupando a tela inteira centralizando os elementos
        <View style={styles.container}>
            {/*Titulo para orientar o usuario */}
            <Text style={styles.titulo}> Segunda tela</Text>
            {/*Texto que usa props: o nome veio da primeira tela */}
            <Text style={styles.boasVindas}>Bem vindo, {nome}</Text>
            <View style={styles.espacoBotao}>
                <Button
                    title="Mostrar Mensagem"
                    color="#2563eb"
                    onPress={aoPressionarMostrarMensagem}
                />
            </View>
            {/* Renderização condicional:
               Só mostramos este texto quando mostrarMensagem for true */}
            {mostrarMensagem && (
                <Text style={styles.mensagem}>Você é legal</Text>
            )}
            <View style={styles.botao}>
                <Button
                    title="Voltar para o menu principal"
                    color="#6b6b6b"
                    onPress={aoVoltar}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        backgroundColor: "#f5f5f5"
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 20,
        textAlign: 'center'
    },
    boasVindas: {
        fontSize: 22,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 20,
        textAlign: 'center'
    },
    espacoBotao: {
        width: '100%',
        maxWidth: 320,
        marginBottom: 14
    },
    mensagem: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f172a',
        marginBottom: 18,
        textAlign: 'center'
    },
    botao: {
        maxWidth: 160,
        alignContent: 'center',
        borderRadius: 80
    }

})
export default SegundaTela;
