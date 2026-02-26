import { Text,StyleSheet } from "react-native";


export default function Texto({txt}){

return(

<Text style ={style.txt} >{txt}</Text>



)


}


const style = StyleSheet.create({

    txt:{

        color:"#333333",
        fontSize:25,
        alignSelf:"flex-start",
        marginLeft:55,
        
    }


})