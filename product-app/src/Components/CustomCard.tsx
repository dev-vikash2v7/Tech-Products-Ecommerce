import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import colors from '../styles/colors';


interface CustomCardProps {
  title: string;
  content: string;
  isSelected: boolean;
  onPress: () => void;
}

const CustomCard: React.FC<CustomCardProps> = ({ title, content, isSelected, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Card
        style={[
          styles.card,
          isSelected && styles.selectedCard,
        ]}
      >
        <Card.Content>
          <Title
            style={[
              styles.cardTitle,
              isSelected && styles.selectedTitle,
            ]}
          >
            {title}
          </Title>
          <Paragraph
            style={[
              styles.cardContent,
              isSelected && styles.selectedContent,
            ]}
          >
            {content}
          </Paragraph>
        </Card.Content>
      </Card>
    </TouchableOpacity>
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
  selectedCard: {
    backgroundColor: '#9F0000',
    borderWidth: 2,
  },
  cardTitle: {
    fontSize: 18,
    color: colors.mainRed,
    fontWeight: '700',
    fontFamily: 'Roboto-Regular',
  },
  selectedTitle: {
    color: 'white',
  },
  cardContent: {
    fontSize: 14,
    color: 'black',
  },
  selectedContent: {
    color: 'white',
  },
});

export default CustomCard;
