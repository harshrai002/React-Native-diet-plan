// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { Ionicons } from '@expo/vector-icons';

// // Import screens
// import HomeScreen from '../Screens/HomeScreen';
// import DietPlanScreen from '../Screens/DietPlanScreen';
// import ExploreScreen from '../Screens/ExploreScreen';
// import ProfileScreen from '../Screens/ProfileScreen';

// export type RootTabParamList = {
//   Home: undefined;
//   'Diet Plan': undefined;
//   Explore: undefined;
//   Profile: undefined;
// };

// const Tab = createBottomTabNavigator<RootTabParamList>();

// export default function TabNavigator() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarIcon: ({ focused, color, size }) => {
//           let iconName: keyof typeof Ionicons.glyphMap;

//           if (route.name === 'Home') {
//             iconName = focused ? 'home' : 'home-outline';
//           } else if (route.name === 'Diet Plan') {
//             iconName = focused ? 'fast-food' : 'fast-food-outline';
//           } else if (route.name === 'Explore') {
//             iconName = focused ? 'search' : 'search-outline';
//           } else {
//             iconName = focused ? 'person' : 'person-outline';
//           }

//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: '#2e86de',
//         tabBarInactiveTintColor: 'gray',
//       })}
//     >
//       <Tab.Screen name="Home" component={HomeScreen} />
//       <Tab.Screen name="Diet Plan" component={DietPlanScreen} />
//       <Tab.Screen name="Explore" component={ExploreScreen} />
//       <Tab.Screen name="Profile" component={ProfileScreen} />
//     </Tab.Navigator>
//   );
// }



import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../Screens/HomeScreen';
import DietPlanScreen from '../Screens/DietPlanScreen';
import ExploreScreen from '../Screens/ExploreScreen';
import ProfileScreen from '../Screens/ProfileScreen';

export type RootTabParamList = {
  Home: undefined;
  'Diet Plan': undefined;
  Explore: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Diet Plan') {
            iconName = focused ? 'fast-food' : 'fast-food-outline';
          } else if (route.name === 'Explore') {
            iconName = focused ? 'search' : 'search-outline';
          } else {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2e86de', // active blue
        tabBarInactiveTintColor: 'gray',   // inactive gray
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Diet Plan" component={DietPlanScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}