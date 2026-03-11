import axios from "axios";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Produto = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
};

export default function HomeScreen() {
  const [tela, setTela] = useState<"login" | "lista" | "detalhes">("login");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [categoria, setCategoria] = useState<"mens-shirts" | "womens-dresses">(
    "mens-shirts"
  );
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(
    null
  );

  function fazerLogin() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert("Atenção", "Preencha e-mail e senha.");
      return;
    }

    setTela("lista");
  }

  function logout() {
    setEmail("");
    setSenha("");
    setProdutoSelecionado(null);
    setTela("login");
  }

  async function buscarProdutos(cat: "mens-shirts" | "womens-dresses") {
    try {
      setCarregando(true);
      setCategoria(cat);

      const response = await axios.get(
        `https://dummyjson.com/products/category/${cat}`
      );

      setProdutos(response.data.products);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os produtos.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (tela === "lista") {
      buscarProdutos("mens-shirts");
    }
  }, [tela]);

  if (tela === "login") {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.backgroundCircleTop} />
        <View style={styles.backgroundCircleBottom} />

        <View style={styles.loginCard}>
          <Text style={styles.badge}>Loja Online</Text>
          <Text style={styles.titulo}>Catálogo Mobile</Text>
          <Text style={styles.subtitulo}>
            Entre para visualizar os produtos por categoria
          </Text>

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            placeholderTextColor="#94A3B8"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#94A3B8"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <TouchableOpacity style={styles.botaoEntrar} onPress={fazerLogin}>
            <Text style={styles.textoBotaoEntrar}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (tela === "detalhes" && produtoSelecionado) {
    return (
      <SafeAreaView style={styles.containerLista}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.headerDetalhes}>
          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={() => setTela("lista")}
          >
            <Text style={styles.textoBotaoSecundario}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoPrimario} onPress={logout}>
            <Text style={styles.textoBotaoPrimario}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detalhesWrapper}>
          <Image
            source={{ uri: produtoSelecionado.thumbnail }}
            style={styles.imagemDetalhe}
          />

          <View style={styles.infoDetalhe}>
            <Text style={styles.tituloDetalhe}>{produtoSelecionado.title}</Text>

            <Text style={styles.descricaoDetalhe}>
              {produtoSelecionado.description}
            </Text>

            <View style={styles.boxPreco}>
              <Text style={styles.precoLabel}>Preço</Text>
              <Text style={styles.preco}>R$ {produtoSelecionado.price}</Text>
            </View>

            <View style={styles.boxDesconto}>
              <Text style={styles.desconto}>
                Desconto: {produtoSelecionado.discountPercentage.toFixed(2)}%
              </Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.containerLista}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerLista}>
        <View>
          <Text style={styles.logoLista}>Catálogo</Text>
          <Text style={styles.textoHeader}>Escolha uma categoria</Text>
        </View>

        <TouchableOpacity style={styles.botaoPrimario} onPress={logout}>
          <Text style={styles.textoBotaoPrimario}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            categoria === "mens-shirts" && styles.tabAtiva,
          ]}
          onPress={() => buscarProdutos("mens-shirts")}
        >
          <Text
            style={[
              styles.textoTab,
              categoria === "mens-shirts" && styles.textoTabAtiva,
            ]}
          >
            Masculino
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            categoria === "womens-dresses" && styles.tabAtiva,
          ]}
          onPress={() => buscarProdutos("womens-dresses")}
        >
          <Text
            style={[
              styles.textoTab,
              categoria === "womens-dresses" && styles.textoTabAtiva,
            ]}
          >
            Feminino
          </Text>
        </TouchableOpacity>
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color="#8B5CF6" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listaConteudo}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.produtoCard}
              onPress={() => {
                setProdutoSelecionado(item);
                setTela("detalhes");
              }}
            >
              <Image source={{ uri: item.thumbnail }} style={styles.imagem} />

              <View style={styles.areaTextoProduto}>
                <Text style={styles.nomeProduto} numberOfLines={2}>
                  {item.title}
                </Text>

                <Text style={styles.precoProduto}>R$ {item.price}</Text>

                <Text style={styles.linkDetalhe}>Toque para ver detalhes</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: "#EEF6FF",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  backgroundCircleTop: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#E9D5FF",
    opacity: 0.7,
  },
  backgroundCircleBottom: {
    position: "absolute",
    bottom: -60,
    left: -50,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#DBEAFE",
    opacity: 0.9,
  },
  loginCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 8,
  },
  badge: {
    alignSelf: "center",
    backgroundColor: "#F3E8FF",
    color: "#7C3AED",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 14,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#5B21B6",
    marginBottom: 8,
  },
  subtitulo: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 14,
    marginBottom: 24,
    lineHeight: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#DDD6FE",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    fontSize: 15,
    color: "#1E293B",
  },
  botaoEntrar: {
    backgroundColor: "#8B5CF6",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  textoBotaoEntrar: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  containerLista: {
    flex: 1,
    backgroundColor: "#EEF6FF",
  },
  headerLista: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 10,
  },
  logoLista: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#5B21B6",
  },
  textoHeader: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
    marginTop: 6,
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    backgroundColor: "#EDE9FE",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DDD6FE",
  },
  tabAtiva: {
    backgroundColor: "#8B5CF6",
    borderColor: "#8B5CF6",
  },
  textoTab: {
    color: "#6D28D9",
    fontWeight: "700",
    fontSize: 14,
  },
  textoTabAtiva: {
    color: "#FFFFFF",
  },
  listaConteudo: {
    padding: 16,
    paddingBottom: 30,
  },
  produtoCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 12,
    marginBottom: 14,
    shadowColor: "#94A3B8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  imagem: {
    width: 92,
    height: 92,
    borderRadius: 18,
    backgroundColor: "#F8FAFC",
  },
  areaTextoProduto: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  nomeProduto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
  },
  precoProduto: {
    fontSize: 15,
    color: "#16A34A",
    fontWeight: "bold",
    marginBottom: 8,
  },
  linkDetalhe: {
    fontSize: 13,
    color: "#64748B",
  },
  botaoPrimario: {
    backgroundColor: "#8B5CF6",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  textoBotaoPrimario: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  headerDetalhes: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 8,
  },
  botaoSecundario: {
    backgroundColor: "#DDD6FE",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  textoBotaoSecundario: {
    color: "#6D28D9",
    fontWeight: "bold",
    fontSize: 14,
  },
  detalhesWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  imagemDetalhe: {
    width: "100%",
    height: 280,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    marginTop: 8,
    marginBottom: 16,
  },
  infoDetalhe: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    shadowColor: "#94A3B8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  tituloDetalhe: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#5B21B6",
    marginBottom: 10,
  },
  descricaoDetalhe: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 22,
    marginBottom: 18,
  },
  boxPreco: {
    backgroundColor: "#EEFBF3",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  precoLabel: {
    fontSize: 13,
    color: "#15803D",
    marginBottom: 4,
  },
  preco: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#16A34A",
  },
  boxDesconto: {
    backgroundColor: "#F5F3FF",
    borderRadius: 16,
    padding: 14,
  },
  desconto: {
    fontSize: 15,
    color: "#6D28D9",
    fontWeight: "600",
  },
});