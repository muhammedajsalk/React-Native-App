
import { Platform, StyleSheet, View, TextInput, Text, Image, ImageBackground, ScrollView, Button } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
const logoImage = require("../../assets/images/icon.png")

export default function HomeScreen() {
  return (

    <View style={{ flex: 1, backgroundColor: 'green', padding: 60 }}>
      <ScrollView>
        <Button title='press'onPress={()=>console.log("pressed")} color={'midnightblue'} disabled/>
      </ScrollView>
    </View>
  );
}


