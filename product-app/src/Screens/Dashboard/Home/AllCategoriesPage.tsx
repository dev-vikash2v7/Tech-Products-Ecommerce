import {
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import React, {FC} from 'react';
import {ButtonWithIcon} from '../../../Components';
import {dummyData, imagePath} from '../../../constants';
import navigationStrings from '../../../constants/navigationStrings';
import styles from './styles';
import colors from '../../../styles/colors';

interface CategoryDetailsProps {
  navigation: any;
  route: any;
}

const AllCategoriesPage: FC<CategoryDetailsProps> = ({navigation, route}) => {
  //   const navigation: any = useNavigation();

  const handleCategoryPress = (category: any) => {
    navigation.navigate(navigationStrings.CATEGORY_DETAILS, {
      categoryDetail: category,
    });
  };

  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label={'All Categories'}
      />
    );
  }

  const renderCategoryItem = ({item}: any) => (
    <TouchableOpacity
      onPress={() => handleCategoryPress(item)}
      style={{
        width: '50%', // Two items per row
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Image
        resizeMode="contain"
        source={item.icon}
        style={{
          width: 60,
          height: 60,
          marginBottom: 8,
        }}
      />
      <Text
        style={{
          fontSize: 14,
          textAlign: 'center',
          fontWeight: '600',
          fontFamily: 'Roboto-Regular',
          color: colors.black,
        }}>
        {item?.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {renderHeader()}
        <FlatList
          data={dummyData.categories}
          keyExtractor={item => `${item.id}`}
          renderItem={renderCategoryItem}
          numColumns={2}
          // contentContainerStyle={styles.listContentContainer}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AllCategoriesPage;
