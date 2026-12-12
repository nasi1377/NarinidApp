
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

import { useRouter } from 'expo-router';
import { getProducts, Product } from '../services/productService';

const categories = [
  'All',
  'New Arrivals',
  'Shirts',
  'Trousers',
  'Jackets',
  'Coats',
];

export default function HomeScreen() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const result = await getProducts();

      setProducts(result);
    } catch (err) {
      console.error('Products API Error:', err);
      setError('Unable to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const formatPrice = (price: string) => {
    const number = Number(price);

    if (Number.isNaN(number)) {
      return price;
    }

    return number.toLocaleString('en-US') + ' Toman';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Pressable>
            <Text style={styles.headerIcon}>☰</Text>
          </Pressable>

          <Text style={styles.logo}>NARNID</Text>

          <View style={styles.headerActions}>
            <Pressable>
              <Text style={styles.headerIcon}>⌕</Text>
            </Pressable>

            <Pressable>
              <Text style={styles.headerIcon}>♡</Text>
            </Pressable>

            <Pressable>
              <Text style={styles.headerIcon}>♧</Text>
            </Pressable>
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.hero}>
          <Text style={styles.heroSmall}>
            WOMEN'S FASHION
          </Text>

          <Text style={styles.heroTitle}>
            Discover Your Style
          </Text>

          <Text style={styles.heroDescription}>
            Elegance in every detail.
          </Text>

          <Pressable style={styles.shopButton}>
            <Text style={styles.shopButtonText}>
              SHOP NOW
            </Text>
          </Pressable>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Categories
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {categories.map((category) => (
              <Pressable
                key={category}
                style={styles.category}
              >
                <Text style={styles.categoryText}>
                  {category}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              New Arrivals
            </Text>

            <Pressable>
              <Text style={styles.viewAll}>
                View All →
              </Text>
            </Pressable>
          </View>

          {/* Loading */}
          {loading && (
            <View style={styles.messageContainer}>
              <ActivityIndicator size="large" color="#795B40" />

              <Text style={styles.messageText}>
                Loading products...
              </Text>
            </View>
          )}

          {/* Error */}
          {!loading && error !== '' && (
            <View style={styles.messageContainer}>
              <Text style={styles.errorText}>
                {error}
              </Text>

              <Pressable
                style={styles.retryButton}
                onPress={loadProducts}
              >
                <Text style={styles.retryText}>
                  Try Again
                </Text>
              </Pressable>
            </View>
          )}

          {/* Empty products */}
          {!loading && error === '' && products.length === 0 && (
            <Text style={styles.messageText}>
              No products available.
            </Text>
          )}

          {/* Products */}
          {!loading && error === '' && (
            <View style={styles.productGrid}>
              {products.map((product) => (
                <Pressable
                  key={product.id}
                  style={styles.productCard}
                  onPress={() =>
                    router.push({
                      pathname: '/products/[id]',
                      params: {
                        id: String(product.id),
                      },
                    })
                  }
                >
                  <View>
                    {product.image_url ? (
                      <Image
                        source={{ uri: product.image_url }}
                        style={styles.productImage}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={[styles.productImage, styles.imagePlaceholder]}>
                        <Text>No Image</Text>
                      </View>
                    )}

                    <Text style={styles.favorite}>♡</Text>
                  </View>

                  <Text style={styles.productName} numberOfLines={2}>
                    {product.title}
                  </Text>

                  <Text style={styles.productPrice}>
                    {formatPrice(product.price)}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>
            NARNID
          </Text>

          <Text style={styles.footerText}>
            Elegance is an attitude.
          </Text>

          <Text style={styles.footerText}>
            © 2026 NARNID.COM
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 65,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  logo: {
    fontSize: 25,
    fontWeight: '700',
    letterSpacing: 4,
    color: '#563D2D',
  },

  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },

  headerIcon: {
    fontSize: 24,
    color: '#563D2D',
  },

  hero: {
    backgroundColor: '#E8DDCB',
    minHeight: 240,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  heroSmall: {
    fontSize: 11,
    letterSpacing: 3,
    color: '#765B43',
  },

  heroTitle: {
    fontSize: 29,
    fontWeight: '600',
    color: '#493526',
    marginTop: 12,
    textAlign: 'center',
  },

  heroDescription: {
    fontSize: 14,
    color: '#765B43',
    marginTop: 10,
  },

  shopButton: {
    backgroundColor: '#493526',
    paddingVertical: 13,
    paddingHorizontal: 30,
    marginTop: 20,
  },

  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    letterSpacing: 2,
  },

  section: {
    paddingHorizontal: 18,
    marginTop: 30,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#35291F',
    marginBottom: 18,
  },

  category: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#D9CBB9',
    marginRight: 10,
  },

  categoryText: {
    fontSize: 12,
    color: '#563D2D',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  viewAll: {
    fontSize: 12,
    color: '#795B40',
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  productCard: {
    width: '48%',
    marginBottom: 25,
  },

  productImage: {
    width: '100%',
    height: 230,
    backgroundColor: '#F3EFE9',
  },

  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  favorite: {
    position: 'absolute',
    top: 10,
    right: 12,
    fontSize: 25,
    color: '#563D2D',
  },

  productName: {
    fontSize: 13,
    color: '#35291F',
    marginTop: 10,
  },

  productPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#795B40',
    marginTop: 5,
  },

  messageContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },

  messageText: {
    fontSize: 14,
    color: '#795B40',
    marginTop: 12,
    textAlign: 'center',
  },

  errorText: {
    fontSize: 14,
    color: '#B3261E',
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: '#493526',
    paddingHorizontal: 25,
    paddingVertical: 12,
    marginTop: 15,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 13,
  },

  footer: {
    backgroundColor: '#F5F0E8',
    alignItems: 'center',
    padding: 30,
    marginTop: 20,
  },

  footerLogo: {
    fontSize: 23,
    fontWeight: '700',
    letterSpacing: 4,
    color: '#563D2D',
  },

  footerText: {
    fontSize: 12,
    color: '#795B40',
    marginTop: 10,
  },
});
