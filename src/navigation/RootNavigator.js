import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CORES } from '../components/cores';
import Loading from '../components/Loading';
import { useAuth } from '../hooks/useAuth';
import AnimalScreen from '../screens/AnimalScreen';
import BiomaScreen from '../screens/BiomaScreen';
import DashboardScreen from '../screens/DashboardScreen';
import DetalhesScreen from '../screens/DetalhesScreen';
import DiarioScreen from '../screens/DiarioScreen';
import FavoritosScreen from '../screens/FavoritosScreen';
import LoginScreen from '../screens/LoginScreen';
import PerfilScreen from '../screens/PerfilScreen';
import RegistroScreen from '../screens/RegistroScreen';
import { sair } from '../services/authService';
import { observarPerfil } from '../services/firestoreService';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const HEADER_OPTIONS = {
  headerStyle: { backgroundColor: CORES.fundo },
  headerTintColor: CORES.verde,
  headerTitleStyle: { color: CORES.texto, fontWeight: '700' },
  contentStyle: { backgroundColor: CORES.fundo },
};

// Botão padrão para abrir o menu lateral nas telas iniciais de cada Stack
function BotaoMenu({ navigation }) {
  return (
    <TouchableOpacity
      accessibilityLabel="Abrir menu"
      onPress={() => navigation.openDrawer()}
      style={{ paddingRight: 12 }}
    >
      <Ionicons color={CORES.verde} name="menu" size={26} />
    </TouchableOpacity>
  );
}

// Fluxo de telas públicas de autenticação
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={HEADER_OPTIONS}>
      <Stack.Screen component={LoginScreen} name="Login" options={{ headerShown: false }} />
      <Stack.Screen component={RegistroScreen} name="Registro" options={{ title: 'Criar Conta' }} />
    </Stack.Navigator>
  );
}

// Stack da aba Início: Dashboard -> Bioma -> Animal / Detalhes
function InicioStack({ navigation }) {
  return (
    <Stack.Navigator screenOptions={HEADER_OPTIONS}>
      <Stack.Screen
        component={DashboardScreen}
        name="Dashboard"
        options={{
          title: 'Biomas do Brasil',
          headerLeft: () => <BotaoMenu navigation={navigation} />,
        }}
      />
      <Stack.Screen component={BiomaScreen} name="Bioma" options={{ title: 'Bioma' }} />
      <Stack.Screen component={AnimalScreen} name="Animal" options={{ title: 'Animal' }} />
      <Stack.Screen component={DetalhesScreen} name="Detalhes" options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
}

// Stack da aba Favoritos: lista de favoritos -> Detalhes
function FavoritosStack({ navigation }) {
  return (
    <Stack.Navigator screenOptions={HEADER_OPTIONS}>
      <Stack.Screen
        component={FavoritosScreen}
        name="FavoritosLista"
        options={{
          title: 'Favoritos',
          headerLeft: () => <BotaoMenu navigation={navigation} />,
        }}
      />
      <Stack.Screen component={DetalhesScreen} name="Detalhes" options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
}

// Conteúdo customizado do Drawer com cabeçalho do usuário e botão Sair
function DrawerContentCustomizado(props) {
  const { usuario } = useAuth();
  const [nomePerfil, setNomePerfil] = useState(usuario?.displayName || '');

  useEffect(() => {
    if (!usuario?.uid) return undefined;
    return observarPerfil(usuario.uid, (perfil) => {
      if (perfil?.nome) {
        setNomePerfil(perfil.nome);
      }
    });
  }, [usuario?.uid]);

  const nomeExibido = nomePerfil || usuario?.displayName || 'Explorador(a)';
  const emailExibido = usuario?.email || '';

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <View style={styles.avatar}>
          <Ionicons color={CORES.branco} name="person" size={24} />
        </View>
        <Text numberOfLines={1} style={styles.drawerNome}>
          {nomeExibido}
        </Text>
        {emailExibido ? (
          <Text numberOfLines={1} style={styles.drawerEmail}>
            {emailExibido}
          </Text>
        ) : null}
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        icon={({ color, size }) => <Ionicons color={color} name="log-out-outline" size={size} />}
        label="Sair"
        onPress={sair}
      />
    </DrawerContentScrollView>
  );
}

// Menu lateral principal para usuários autenticados
function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContentCustomizado {...props} />}
      screenOptions={{
        drawerActiveTintColor: CORES.verde,
        drawerInactiveTintColor: CORES.textoSecundario,
        headerStyle: { backgroundColor: CORES.fundo },
        headerTintColor: CORES.verde,
        headerTitleStyle: { color: CORES.texto, fontWeight: '700' },
        sceneStyle: { backgroundColor: CORES.fundo },
      }}
    >
      <Drawer.Screen
        component={InicioStack}
        name="Inicio"
        options={{
          title: 'Início',
          drawerLabel: 'Início',
          headerShown: false,
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} name="home-outline" size={size} />
          ),
        }}
      />
      <Drawer.Screen
        component={FavoritosStack}
        name="Favoritos"
        options={{
          title: 'Favoritos',
          drawerLabel: 'Favoritos',
          headerShown: false,
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} name="heart-outline" size={size} />
          ),
        }}
      />
      <Drawer.Screen
        component={DiarioScreen}
        name="Diario"
        options={{
          title: 'Diário de Observação',
          drawerLabel: 'Diário',
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} name="book-outline" size={size} />
          ),
        }}
      />
      <Drawer.Screen
        component={PerfilScreen}
        name="Perfil"
        options={{
          title: 'Perfil',
          drawerLabel: 'Perfil',
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} name="person-outline" size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// Navegador raiz controlado pelo estado de autenticação
export default function RootNavigator() {
  const { usuario, carregando } = useAuth();

  if (carregando) {
    return <Loading />;
  }

  return usuario ? <AppDrawer /> : <AuthStack />;
}

const styles = StyleSheet.create({
  drawerHeader: {
    backgroundColor: CORES.fundo,
    borderBottomColor: CORES.borda,
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 8,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: CORES.verde,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  drawerNome: {
    color: CORES.texto,
    fontSize: 16,
    fontWeight: '700',
  },
  drawerEmail: {
    color: CORES.textoSecundario,
    fontSize: 13,
    marginTop: 2,
  },
});
