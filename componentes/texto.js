import react from "react";
import { StyleSheet } from "react-native";


export default function Texto(Children, style) {
    let estilo = estilos.texto;

    if (style?.fontWeight === 'bold') {
        estilo.estilos.textoNegrito
    }

    return <Text style={[style, estilo]}> {children}</Text>
}

const estilos = StyleSheet.create({
    texto: {
        fontFamily: 'MontserraRegular',
        fontWeight: 'normal'
    },
    textoNegrito: {
        fontFamily: 'MontserraBold',
        fontWeight: 'normal',
    }
});