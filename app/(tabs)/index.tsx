
import { Platform, StyleSheet, View, TextInput, Text, Image, ImageBackground, ScrollView } from 'react-native';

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
        {/* <TextInput>
        Hello world
      </TextInput>
      <Image source={logoImage} style={{height:300,width:300}}/>
      <Image source={{ uri: 'https://picsum.photos/200' }} style={{height:300,width:300}}/> */}
        <Image source={logoImage} style={{ height: 300, width: 300 }} />
        <TextInput>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Unde, fugit inventore quia itaque quod pariatur quidem. Sint cumque nisi architecto, vitae deserunt ad placeat. Recusandae vel omnis corporis nesciunt corrupti. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum eaque cum enim eligendi dolor sequi quia, soluta pariatur facere sint neque labore accusamus, asperiores consectetur, maxime ipsa tenetur dolorem autem. Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum illum a, quasi quo cumque animi nemo? Voluptatem, deleniti? Repellendus quibusdam, sequi provident obcaecati libero animi pariatur cupiditate tempore amet ut! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id excepturi iusto corporis, molestiae amet aliquam, voluptatum dolorem sint illo molestias illum debitis aliquid magni tempora omnis nulla blanditiis minus reiciendis!</TextInput>
        <Image source={logoImage} style={{ height: 300, width: 300 }} />
        <Image source={logoImage} style={{ height: 300, width: 300 }} />
      </ScrollView>
    </View>
  );
}


