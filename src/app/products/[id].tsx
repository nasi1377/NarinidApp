
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

const product = {
  name: 'Elegant Black Blouse',
  price: 45,
  description:
    'An elegant blouse designed for a modern and comfortable style.',
  image:
    'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800',
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Black', 'Beige', 'Brown'],
};

export default function ProductDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Black');
  const [quantity, setQuantity] = useState(1);

  return (
    <ScrollView style={styles.container}>

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.productId}>
          PRODUCT #{id}
        </Text>

        <Text style={styles.title}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          ${product.price.toFixed(2)}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.label}>Select Size</Text>

        <View style={styles.options}>
          {product.sizes.map((size) => (
            <Pressable
              key={size}
              onPress={() => setSelectedSize(size)}
              style={[
                styles.option,
                selectedSize === size && styles.selected,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedSize === size && styles.selectedText,
                ]}
              >
                {size}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Select Color</Text>

        <View style={styles.options}>
          {product.colors.map((color) => (
            <Pressable
              key={color}
              onPress={() => setSelectedColor(color)}
              style={[
                styles.colorOption,
                selectedColor === color && styles.selected,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedColor === color && styles.selectedText,
                ]}
              >
                {color}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Quantity</Text>

        <View style={styles.quantity}>
          <Pressable
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.quantityButton}>−</Text>
          </Pressable>

          <Text style={styles.quantityNumber}>{quantity}</Text>

          <Pressable
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.quantityButton}>+</Text>
          </Pressable>
        </View>

        <Pressable style={styles.addButton}>
          <Text style={styles.addButtonText}>
            ADD TO CART
          </Text>
        </Pressable>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 18,
  },
  backText: {
    color: '#563D2D',
    fontSize: 15,
  },
  image: {
    width: '100%',
    height: 420,
    backgroundColor: '#F3EFE9',
  },
  content: {
    padding: 20,
  },
  productId: {
    fontSize: 11,
    color: '#999',
    letterSpacing: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#35291F',
    marginTop: 10,
  },
  price: {
    fontSize: 20,
    color: '#795B40',
    marginTop: 12,
  },
  description: {
    fontSize: 14,
    color: '#777',
    lineHeight: 23,
    marginTop: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 25,
    marginBottom: 12,
    color: '#35291F',
  },
  options: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  option: {
    borderWidth: 1,
    borderColor: '#D9CBB9',
    padding: 12,
    minWidth: 45,
    alignItems: 'center',
  },
  colorOption: {
    borderWidth: 1,
    borderColor: '#D9CBB9',
    padding: 12,
  },
  selected: {
    backgroundColor: '#563D2D',
    borderColor: '#563D2D',
  },
  optionText: {
    color: '#563D2D',
  },
  selectedText: {
    color: '#FFFFFF',
  },
  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  quantityButton: {
    fontSize: 25,
    color: '#563D2D',
  },
  quantityNumber: {
    fontSize: 18,
  },
  addButton: {
    backgroundColor: '#563D2D',
    padding: 17,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  addButtonText: {
    color: '#FFFFFF',
    letterSpacing: 2,
    fontWeight: '600',
  },
});
