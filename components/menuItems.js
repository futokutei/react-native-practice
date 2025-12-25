import { View, Text, StyleSheet, FlatList } from 'react-native';

const menuItemsToDisplay = [
  { name: 'Хумус', price: '$5.00', id: '1A' },
  { name: 'Мутабал', price: '$5.00', id: '2B' },
  { name: 'Фалафель', price: '$7.50', id: '3C' },
  { name: 'Мариновані оливки', price: '$5.00', id: '4D' },
  { name: 'Кофта', price: '$5.00', id: '5E' },
  { name: 'Салат з баклажанів', price: '$8.50', id: '6F' },
  { name: 'Лентичний бургер', price: '$10.00', id: '7G' },
  { name: 'Копчений лосось', price: '$14.00', id: '8H' },
  { name: 'Кофта-бургер', price: '$11.00', id: '9I' },
];

const Item = ({ name, price }) => (
  <View style={menuStyles.innerContainer}>
    <Text style={menuStyles.itemText}>{name}</Text>
    <Text style={menuStyles.itemText}>{price}</Text>
  </View>
);

const MenuItems = () => {
  const renderItem = ({ item }) => <Item name={item.name} price={item.price} />;

  return (
    <View style={menuStyles.container}>
      <FlatList
        data={menuItemsToDisplay}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}></FlatList>
    </View>
  );
};

const menuStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    paddingHorizontal: 40,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemText: {
    color: '#F4CE14',
    fontSize: 20,
  },
});

export default MenuItems;