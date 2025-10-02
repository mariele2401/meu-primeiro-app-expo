import react from "react";
import { Image,StyleSheet,Dimensions} from 'react-native'

import Texto from "./texto";
import topo from "../assets/assets/topo.png";

const width = Dimensions.get('screen').width;

export default function Topo({titulo}){
    return<>
    <image source={topo} style={estilos.topo} />
    <texto style={estilos.titulo}> {titulo} </texto>
    </>
}

const estilos = StyleSheet.creat ({

    topo:{
        width: "100%",
        height: 578 / 786 * width,
    },
    titulo:{
        width:"100%",
        position:"absolute",
        textAlign: "center",
        fontSize:16,
        LineHeight:26,
        color:"white",
        fontWeith:"bold",
        padding:16,
        }
});