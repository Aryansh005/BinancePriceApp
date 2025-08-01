import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useBinancePrice } from "./src/hooks/useBinancePrice"

export default function App() {
  const priceData = useBinancePrice(20);

  const renderItem = ({ item }:any) => (
    <View style={[styles.card, { borderLeftColor: item.isUp ? 'green' : 'red' }]}>
      <Text style={styles.price}>${item.price}</Text>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>BTC/USDT Price Updates</Text>
      <FlatList
        data={priceData}
        renderItem={renderItem}
        keyExtractor={(item:any) => item.key}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    paddingTop: 40,
  },
  header: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1e1e1e',
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 12,
    borderRadius: 10,
    borderLeftWidth: 5,
  },
  price: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  time: {
    color: '#999',
    marginTop: 4,
  },
});
