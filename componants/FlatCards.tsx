
import { View, Text, StyleSheet, FlatList } from 'react-native';
import React from 'react';

const FlatCards = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>FlatCards</Text>

      <View style={styles.cardContainer}>
        <View style={[styles.card, styles.card1]}>
          <Text style={styles.cardText}>Red</Text>
        </View>

        <View style={[styles.card, styles.card2]}>
          <Text style={styles.cardText}>Blue</Text>
        </View>

        <View style={[styles.card, styles.card3]}>
          <Text style={styles.cardText}>Green</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  card: {
    width: 100,
    height: 100,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    margin:5,
  },

  card1: {
    backgroundColor: 'red',
  },

  card2: {
    backgroundColor: 'blue',
  },

  card3: {
    backgroundColor: 'green',
  },

  cardText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default FlatCards;
