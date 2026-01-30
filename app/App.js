import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./home/Home";
import MyFiles from "./screens/MyFiles";
import Courses from "./screens/Courses";
import Enrollment from "./screens/Enrollment";
import Clearance from "./screens/Clearance";
import Trash from "./screens/Trash";
import Pending from "./screens/Pending";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="MyFiles" component={MyFiles} />
        <Stack.Screen name="Courses" component={Courses} />
        <Stack.Screen name="Enrollment" component={Enrollment} />
        <Stack.Screen name="Clearance" component={Clearance} />
        <Stack.Screen name="Trash" component={Trash} />
        <Stack.Screen name="Pending" component={Pending} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
