// CustomCard.js

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

interface DeliveryGuidenceCardProps {
  title: string;
  content: string;
}

const DeliveryGuidenceCard: React.FC<DeliveryGuidenceCardProps> = ({ title, content }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title style={styles.cardTitle}>{title}</Title>
        <Paragraph style={styles.cardContent}>{content}</Paragraph>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 10,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'white',
    elevation: 3, // Box shadow for Android
    shadowColor: '#000', // Box shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  cardTitle: {
    fontSize: 18,
    color: 'black',
    fontWeight: '700',
    fontFamily: 'Roboto-Regular',
  },
  cardContent: {
    fontSize: 14,
    color: 'black',
  },
});

export default DeliveryGuidenceCard;
