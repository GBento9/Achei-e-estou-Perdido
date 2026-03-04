import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View, Dimensions, } from "react-native";
import { FlatList, TouchableOpacity } from "react-native-gesture-handler";


const { width } = Dimensions.get("window")

const Perdidos = [
  { item: "Mochila", image: "🎒" },
  { item: "Chave", image: "🔑" },
  { item: "Fone de Ouvido", image: "📱" },
]


export default function Index() {
  return (
    <SafeAreaView >

      <ScrollView style={style.container} showsVerticalScrollIndicator={false}>
        <View>
          <Text style={style.mainTitle}>Achei</Text>
          <Text style={style.perdidoText}>Perdido</Text>
          <Text style={style.welcomeText}>SENAI - Ricardo Lerner · 12 itens ativos</Text>
        </View>


        <View style={style.categoryContainer}>
          <Text style={style.categoryText}>Todos</Text>
          <Text style={style.categoryText}>Perdidos</Text>
          <Text style={style.categoryText}>Encontrados</Text>
          <Text style={style.categoryText}>Retirados</Text>
        </View>


        <View>
          <Text>Esta Semana</Text>
        </View>

        <View>
          <FlatList
            data={Perdidos}
            renderItem={({ item }) => (
              <View style={style.itemContainer}>
                <Text style={style.itemImage}>{item.image}</Text>
                <Text style={style.itemName}>{item.item}</Text>
              </View>
          
            )}
          />
        </View>


      </ScrollView >
    </SafeAreaView >
  );
}

const style = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingHorizontal: 15,
    flex: 1,
    color: "#b6b6b6"
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold"
  },
  welcomeText: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 25
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    border: "1px solid #c9c9c9",
  },
  itemName: {
    fontSize: 18,
    marginLeft: 10
  },
  itemImage: {
    fontSize: 50, 
  },
  perdidoText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#ff2802",
    fontStyle: "italic"
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "bold",
    opacity: 0.8,
    border: "1px solid #bebebe",
    borderRadius: 20,
    paddingHorizontal: 10,
    color: "#b6b6b6"
  },
})

