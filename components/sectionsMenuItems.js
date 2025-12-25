import { View, Text, StyleSheet, SectionList } from 'react-native';

const menuItemsToDisplay = [
  {
    title: 'Закуски',
    data: [
      { name: 'Хумус', price: '$5.00' },
      { name: 'Мутабал', price: '$5.00' },
      { name: 'Фалафель', price: '$7.50' },
      { name: 'Мариновані оливки', price: '$5.00' },
      { name: 'Кофта', price: '$5.00' },
      { name: 'Салат з баклажанів', price: '$8.50' },
    ],
  },
  {
    title: 'Основні страви',
    data: [
      { name: 'Лентичний бургер', price: '$10.00' },
      { name: 'Копчений лосось', price: '$14.00' },
      { name: 'Кофта-бургер', price: '$11.00' },
      { name: 'Турецький кебаб', price: '$15.50' },
    ],
  },
  {
    title: 'Додатки',
    data: [
      { name: 'Картопля фрі', price: '$3.00' },
      { name: 'Рис з маслом', price: '$3.00' },
      { name: 'Грінки', price: '$3.00' },
      { name: 'Піта', price: '$3.00' },
      { name: 'Лентичний суп', price: '$3.75' },
      { name: 'Грецький салат', price: '$6.00' },
      { name: 'Рисовий пилав', price: '$4.00' },
    ],
  },
  {
    title: 'Десерти',
    data: [
      { name: 'Баклава', price: '$3.00' },
      { name: 'Тартуфо', price: '$3.00' },
      { name: 'Тірамісу', price: '$5.00' },
      { name: 'Пана Кота', price: '$5.00' },
    ],
  },
];

const Item = ({ name, price }) => (
  <View style={styles.innerContainer}>
    <Text style={styles.itemText}>{name}</Text>
    <Text style={styles.itemText}>{price}</Text>
  </View>
);

const renderItem = ({ item }) => <Item name={item.name} price={item.price} />;

function SectionMenuItems(){
    return(
        <View style={styles.container}>
            <SectionList
                sections={menuItemsToDisplay}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={styles.sectionHeader}>{title}</Text>
                )}
                keyExtractor={(item, index) => item.name + index}
            />
        </View>
    );
}

const styles = StyleSheet.create({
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
  sectionHeader: {
    backgroundColor: '#F4CE14',
    color: 'black',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 10,
  }
});

export default SectionMenuItems;