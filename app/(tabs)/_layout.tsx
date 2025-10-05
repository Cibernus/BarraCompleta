import { Tabs } from "expo-router";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#007aff",       // Azul vibrante para íconos activos
        tabBarInactiveTintColor: "#6e6e6e",     // Gris medio para íconos inactivos
        tabBarStyle: {
          height: 98,               // Aumenta la altura total
          paddingBottom: 16,       // Espacio inferior
          paddingTop: 12,          // Espacio superior
          borderTopWidth: 0,       // Elimina borde superior
          backgroundColor: "#fff", // Fondo blanco limpio
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                backgroundColor: focused ? "#e0e0e0" : "transparent",
                borderRadius: 100,
                padding: 1,
                 width: 48, 
                  height: 48,
                  justifyContent: "center",
                  alignItems: "center",


                
                
              }}
            >
              <MaterialCommunityIcons name="home-outline" color={color} size={size} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="inventario"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                backgroundColor: focused ? "#e0e0e0" : "transparent",
                borderRadius: 100,
                padding: 1,
                 width: 48, 
                 height: 48,
                justifyContent: "center",
                alignItems: "center",

              }}
            >
              <MaterialCommunityIcons name="archive-outline" color={color} size={size} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="scanner"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                backgroundColor: focused ? "#e0e0e0" : "transparent",
                borderRadius: 100,
                padding: 1,
                 width: 48, 
                 height: 48,
                justifyContent: "center",
                alignItems: "center",

              }}
            >
              <MaterialCommunityIcons name="barcode-scan" color={color} size={size} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="reloj"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                backgroundColor: focused ? "#e0e0e0" : "transparent",
                borderRadius: 100,
                padding: 1,
                width: 48, 
                height: 48,
                 justifyContent: "center",
                alignItems: "center",

              }}
            >
              <Ionicons name="time-outline" color={color} size={size} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="usuario"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                backgroundColor: focused ? "#e0e0e0" : "transparent",
                borderRadius: 100,
                padding: 1,
                 width: 48, 
                height: 48,
                 justifyContent: "center",
                alignItems: "center",

              }}
            >
              <Ionicons name="person-outline" color={color} size={size} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}