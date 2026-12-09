import { Ionicons } from '@expo/vector-icons';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { CORES } from '../components/cores';
import Loading from '../components/Loading';
import { useAuth } from '../hooks/useAuth';
import AnimalScreen from '../screens/AnimalScreen';
import BiomaScreen from '../screens/BiomaScreen';
import DiarioScreen from '../screens/DiarioScreen';
import InicioScreen from '../screens/InicioScreen';
import LoginScreen from '../screens/LoginScreen';
import RegistroScreen from '../screens/RegistroScreen';
import { sair } from '../services/authService';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const HEADER_OPTIONS = {
  headerStyle: { backgroundColor: CORES.fundo },
  headerTintColor: CORES.verde,
  headerTitleStyle: { color: CORES.texto, fontWeight: '700' },
  contentStyle: { backgroundColor: CORES.fundo },
};

// Fluxo de telas públicas de autenticação
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={HEADER_OPTIONS}>
      <Stack.Screen component={LoginScreen} name="Login" options={{ headerShown: false }} />
      <Stack.Screen component={RegistroScreen} name="Registro" options={{ title: 'Criar Conta' }} />
    </Stack.Navigator>
  );
}

// Fluxo interno da aba Início: lista de biomas -> Bioma -> Animal
function BiomasStack({ navigation }) {
  return (
    <Stack.Navigator screenOptions={HEADER_OPTIONS}>
      <Stack.Screen
        component={InicioScreen}
        name="Inicio"
        options={{
          title: 'Biomas do Brasil',
          headerLeft: () => (
            <TouchableOpacity
              accessibilityLabel="Abrir menu"
              onPress={() => navigation.openDrawer()}
              style={{ paddingRight: 12 }}
            >
              <Ionicons color={CORES.verde} name="menu" size={26} />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen component={BiomaScreen} name="Bioma" options={{ title: 'Bioma' }} />
      <Stack.Screen component={AnimalScreen} name="Animal" options={{ title: 'Animal' }} />
    </Stack.Navigator>
  );
}

// Conteúdo customizado do menu lateral incluindo o botão Sair
function DrawerContentCustomizado(props) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      <DrawerItem
        icon={({ color, size }) => <Ionicons color={color} name="log-out-outline" size={size} />}
        label="Sair"
        onPress={sair}
      />
    </DrawerContentScrollView>
  );
}

// Menu lateral principal exibido para usuários autenticados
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
        component={BiomasStack}
        name="InicioStack"
        options={{
          title: 'Início',
          drawerLabel: 'Início',
          headerShown: false,
          drawerIcon: ({ color, size }) => <Ionicons color={color} name="leaf-outline" size={size} />,
        }}
      />
      <Drawer.Screen
        component={DiarioScreen}
        name="Diario"
        options={{
          title: 'Diário de Observação',
          drawerLabel: 'Diário',
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} name="journal-outline" size={size} />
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
