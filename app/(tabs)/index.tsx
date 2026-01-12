
import { Platform, StyleSheet, View, TextInput, Text ,Image, ImageBackground} from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
const logoImage =require("../../assets/images/icon.png")

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: 'green', padding: 120 }}>
      {/* <TextInput>
        Hello world
      </TextInput>
      <Image source={logoImage} style={{height:300,width:300}}/>
      <Image source={{ uri: 'https://picsum.photos/200' }} style={{height:300,width:300}}/> */}
      <ImageBackground source={logoImage} style={{flex:1}}>
         <TextInput>Hiii</TextInput>
      </ImageBackground>
    </View>
  );
}


