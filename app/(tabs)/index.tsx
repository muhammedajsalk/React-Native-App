import { Image } from 'expo-image';
import { Platform, StyleSheet, View,TextInput } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={{flex:1, backgroundColor:'green'}}>
          <View style={{height:200,width:200,backgroundColor:"red"}}></View>
          <View style={{height:200,width:200,backgroundColor:"yellow"}}></View>
          <View style={{height:200,width:200,backgroundColor:"black"}}></View>
    </View>
  );
}


